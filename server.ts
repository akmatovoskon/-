/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

// Load environmental variables
dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Middleware for parsing JSON requests
  app.use(express.json());

  // Check if Gemini API Key is loaded
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn("⚠️ Warning: GEMINI_API_KEY environment variable is missing. AI Style Advisor will return static helpful fallback advice.");
  }

  // AI Style Advisor API Route
  app.post('/api/gemini/advisor', async (req, res) => {
    try {
      const { faceShape, hairType, stylePreference, beardLove } = req.body;

      if (!faceShape || !hairType || !stylePreference) {
        return res.status(400).json({
          error: 'Тиешелүү параметрлер (бет түзүлүшү, чачтын түрү жана стили) толук берилген жок.'
        });
      }

      // If key is missing, return a beautiful fallback advice in Kyrgyz
      if (!apiKey) {
        let fallbackService = "Премиум чач кыркуу (Classic)";
        let fallbackStylist = "Алихан Саматов";
        if (stylePreference === 'sport' || stylePreference === 'creative') {
          fallbackService = 'Мурут жана сакал контуру';
          fallbackStylist = 'Данияр Исмаилов';
        }

        return res.json({
          text: `**Кутмандуу күн!** Сиздин билдирүүңүзгө ылайык, төмөнкүдөй кесипкөй сунуштарды беребиз:

1. **Сунушталган чач жасалгасы:** Бет түзүлүшүңүз **${faceShape}** жана чачыңыздын катуулугу **${hairType}** болгондуктан, сизге заманбап контурлары бар кыркуулар абдан жарашат. Бул бет капталдарын ачып, симметрияны баса белгилейт.
2. **Тиешелүү Кызмат:** Биздин топтомдогу **"${fallbackService}"** сизге эң сонун туура келет.
3. **Ылайыктуу Чебер:** Бул багытта чоң тажрыйбасы бар биздин чебер **${fallbackStylist}** сизге өзгөчө кызмат көрсөтө алат.

Элит чач тарачка келип, кайталангыс образыңызды түзүңүз!`,
          recommendedServiceId: stylePreference === 'sport' ? 's-4' : 's-1',
          recommendedStylistId: stylePreference === 'sport' ? 'st-2' : 'st-1'
        });
      }

      // Initialize Google Gen AI
      const ai = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });

      const prompt = `Мага жеке стилдик кеңеш керек. Бет Түзүлүшүм: "${faceShape}", Чачымдын катуулугу: "${hairType}", Каалаган стил: "${stylePreference}", Сакал жөнүндө каалоом: "${beardLove ? "Сакал оңдотуу/жасоо каалайм" : "Сакалым жок же алдыргым келет"}". 
Мага ылайыктуу чач үлгүсүн сунуштап, эмне үчүн жарашарын түшүндүрүп бер. Ошондой эле, "ELIT VIP", "Сакал жасалгалоо", "Премиум чач кыркуу (Classic)" же биздин башка кызматтардан кайсынысын тандап алсам жарашарын айтып кет.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash',
        contents: prompt,
        config: {
          systemInstruction: `Сен премиум деңгээлдеги "ELIT CHACH TARACH" барбершопунун маалыматтык акылдуу стилист-абзацысың. Кардарларга өз образдарын табууга жардам бересиң. 
Жоопту ТУПТУУРА, кооз жана сылык КЫРГЫЗ ТИЛИНДЕ гана кайтар. Жообуңда төмөнкүлөр камтылсын:
- Ижарага/сунушка туура келген чач ыкмасы же сакал аспекти.
- Эмне үчүн бул бет түзүлүшкө жана чачка ошол стиль ылайыктуу.
- Эстетикалык жактан жагымдуу, структураланган, тизмектер (formatting) менен кооздолгон кыска текстик жооп. 
- Акырында биздин кызматтардан бирин тандап алууга чакыруу жаса.`,
          temperature: 0.7,
        }
      });

      const responseText = response.text || "Кечиресиз, ЖИ жооп бере алган жок. Сураныч, кайра аракет кылыңыз.";

      // Determine an automated recommendation back based on preference
      let recommendedServiceId = 's-1';
      let recommendedStylistId = 'st-1';

      if (stylePreference === 'creative') {
        recommendedServiceId = 's-3'; // VIP Complex
        recommendedStylistId = 'st-2'; // Daniyar Fade master
      } else if (stylePreference === 'sport') {
        recommendedServiceId = 's-1'; // Classic
        recommendedStylistId = 'st-3'; // Ruslan
      } else if (beardLove) {
        recommendedServiceId = 's-2'; // Beard style
        recommendedStylistId = 'st-2'; // Daniyar
      } else {
        recommendedServiceId = 's-1';
        recommendedStylistId = 'st-1';
      }

      return res.json({
        text: responseText,
        recommendedServiceId,
        recommendedStylistId
      });

    } catch (error: any) {
      console.error('Error generating AI advice:', error);
      return res.status(500).json({
        error: 'Жасалма интеллект сунушун иштеп чыгууда ката кетти.',
        details: error.message
      });
    }
  });

  // Conversational Chatbot API Route
  app.post('/api/gemini/chat', async (req, res) => {
    try {
      const { history, message } = req.body;

      if (!message) {
        return res.status(400).json({ error: 'Кабар бош болбошу керек.' });
      }

      // If key is missing, return a beautiful smart fallback chatbot in Kyrgyz
      if (!apiKey) {
        const textLower = message.toLowerCase();
        let reply = "Кечиресиз, менин тармагым азыр иштебей жатат. Бирок мен сизге жардам бере алам: биздин премиум салон Бишкек шаарынын Абдрахманов көчөсү 170 дарегинде жайгашкан. Байланыш номурубуз: +996 (770) 123-456. Кандай кызматтарды издеп жатасыз?";
        
        if (textLower.includes('саламат') || textLower.includes('салам') || textLower.includes('привет') || textLower.includes('алейкум')) {
          reply = "Саламатсызбы! Мен 'Элит Чач Тарач' салонунун онлайн ЖИ жардамчысымын. Сизге кызматтарыбыз, баалар, чеберлер же жайгашкан жерибиз боюнча кандай маалымат керек?";
        } else if (textLower.includes('баа') || textLower.includes('кызмат') || textLower.includes('сом') || textLower.includes('прайс') || textLower.includes('услуг')) {
          reply = "Биздин негизги кызматтарыбыз:\n\n1. **Премиум чач кыркуу (Classic)** — 600 сом\n2. **Сакал жасалгалоо жана сырдоо** — 400 сом\n3. **Комплекс 'ELIT VIP'** — 1300 сом\n4. **Мурут жана сакал контуру** — 300 сом\n5. **Балдар үчүн чач кыркуу** — 450 сом\n6. **Баш жана жаак терисин тазалоо (SPA)** — 500 сом\n7. **Ата-Бала топтому** — 950 сом.\n\nКайсы кызматка жазылууну каалайсыз?";
        } else if (textLower.includes('чебер') || textLower.includes('мастер') || textLower.includes('алихан') || textLower.includes('данияр') || textLower.includes('руслан') || textLower.includes('белек')) {
          reply = "Бизде эң мыкты кесиптик чеберлер иштейт:\n\n- **Алихан Саматов** (Арт-Директор, 8 жыл тажрыйба, классикалык кыркуулар)\n- **Данияр Исмаилов** (Бренд Чебер, 6 жыл тажрыйба, Fade жана Сакал дизайны)\n- **Руслан Бекбоев** (Топ Барбер, 5 жыл тажрыйба, Ысык устара менен сакал алуу)\n- **Белек Тынчтыков** (Барбер, 3 жыл тажрыйба, Балдардын чач кыркуусу).\n\nКайсы чеберди тандап берейин?";
        } else if (textLower.includes('дарек') || textLower.includes('карта') || textLower.includes('кайда') || textLower.includes('адрес') || textLower.includes('карте') || textLower.includes('2гис') || textLower.includes('гис')) {
          reply = "Биз Бишкек шаары, Абдрахманов көчөсү, 170 (Карасаев көчөсү менен кесилиште) дарегинде жайгашканбыз. Башкы беттеги интерактивдүү 2ГИС картабыздан толук багыт алсаңыз болот. Иштөө убактыбыз күн сайын 10:00 — 21:00.";
        } else if (textLower.includes('жазыл') || textLower.includes('брон') || textLower.includes('запись') || textLower.includes('записаться')) {
          reply = "Онлайн жазылуу үчүн жогорудагы менюдан **'Азыр жазылуу'** баскычын басыңыз же биздин акылдуу ЖИ Кеңешчибиздин жардамы менен өзүңүзгө ылайыктуу стилди тандап, дароо брондоңуз!";
        } else if (textLower.includes('рахмат') || textLower.includes('спасибо') || textLower.includes('ыракмат')) {
          reply = "Сизге дагы рахмат! 'Элит Чач Тарач' салону сизге ар дайым эшигин ачат. Суроолоруңуз болсо жаза бериңиз!";
        }

        return res.json({ text: reply });
      }

      // Initialize Google Gen AI
      const ai = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          }
        }
      });

      // Construct history contents formatted correctly
      const chatContents: any[] = [];
      if (Array.isArray(history)) {
        for (const turn of history) {
          chatContents.push({
            role: turn.sender === 'user' ? 'user' : 'model',
            parts: [{ text: turn.text }]
          });
        }
      }

      // Add the latest user message
      chatContents.push({
        role: 'user',
        parts: [{ text: message }]
      });

      const systemInstruction = `Сен премиалдык деңгээлдеги "ELIT CHACH TARACH" (Бишкек ш.) барбершопунун онлайн ЖИ жардамчысысың (чат-бот). 
Сенин максатың — кардарларга кызматтар, баалар, чеберлер, дарек же иштөө тартиби боюнча сылык, достук маанайда жана кооз КЫРГЫЗ ТИЛИНДЕ гана суроолоруна жооп берүү.

Биздин Маалымат базабыз:
Дарегибиз: Бишкек шаары, Абдрахманов көчөсү, 170 (Карасаев кесилиши).
Иштөө убактыбыз: күн сайын саат 10:00дон 21:00го чейин.
Телефон номурубуз: +996 (770) 123-456.

Биздин кызматтарыбыз жана бааларыбыз:
1. Премиум чач кыркуу (Classic) — 600 сом (жуу жана стилдөө камтылган).
2. Сакал жасалгалоо жана сырдоо — 400 сом (ысык компресс, триммер, премиум майлар).
3. Комплекс "ELIT VIP" — 1300 сом (чач кыркуу, сакал, кара маска, бет массажы).
4. Мурут жана сакал контуру — 300 сом (тез арада так сызыктар).
5. Балдар үчүн чач кыркуу (12 жашка чейин) — 450 сом.
6. Баш жана жаак терисин тазалоо (SPA) — 500 сом.
7. Ата-Бала пакети — 950 сом.

Биздин чеберлерибиз:
- Алихан Саматов (Арт-Директор, 8 жыл тажрыйба, классика тармагы, консультация).
- Данияр Исмаилов (Бренд Чебер, 6 жыл тажрыйба, Fade жана Сакал моделдери).
- Руслан Бекбоев (Топ Барбер, 5 жыл тажрыйба, ысык устара, баш массаж жана SPA).
- Белек Тынчтыков (Барбер, 3 жыл тажрыйба, балдарга кыркуу, креативдүү чач боёо).

Биздин негизги чач кыркуу түрлөрүбүз (сүрөттөрү менен биздин сайттын "Чач кыркуу түрлөрү" кошумча барагында жеткиликтүү):
- **Фейд (Fade)**: Желкедеги жана капталдардагы чачтардын абдан жукадан өтө кылдаттык менен узарып өтүү динамикасы.
- **Андеркат (Undercut)**: Чачтын каптал кабаттары менен үстүңкү калың бөлүгүнүн ортосундагы кескин айырмачылык.
- **Кроп (Textured Crop)**: Текстура берилип, маңдай сызыгы түз жана калың кыркылган спорттук-заманбап үлгү.
- **Помпадур (Pompadour)**: Чачтын маңдай бөлүгүн жогору көтөрүп, артка карай кылдаттык менен таралат.

Эрежелер:
- Жоопторду ар дайым КЫРГЫЗ ТИЛИНДЕ гана кайтар.
- Жообуң кыска, так, сылык жана кооз структурулаган болсун (тизмектерди же калың жазууларды колдоно аласың).
- Суроого тиешелүү гана маалымат берип, кардарды маалыматтык сүрөттөрдү көрүү үчүн биздин "Чач кыркуу түрлөрү" бөлүмүн кароого жана онлайн брондоого чакыр.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash',
        contents: chatContents,
        config: {
          systemInstruction,
          temperature: 0.6,
        }
      });

      return res.json({
        text: response.text || "Кечиресиз, азыр сурооңузду түшүнө албай жатам. Дагы бир жолу тактап жазып көрүңүзчү."
      });

    } catch (error: any) {
      console.error('Error in chatbot API:', error);
      return res.status(500).json({
        error: 'Жасалма интеллект чатбот кызматында ката кетти.',
        details: error.message
      });
    }
  });

  // Serve static assets or mount Vite Developer Server Middleware
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
    console.log(`Vite Development server loaded & running.`);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
    console.log(`Production static asset routers configured.`);
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Full-stack server successfully running on http://localhost:${PORT}`);
  });
}

startServer();
