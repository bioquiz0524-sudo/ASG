import 'dotenv/config';
import express, { type Request, type Response, type NextFunction } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import multer from 'multer';
import PDFDocument from 'pdfkit';
import nodemailer from 'nodemailer';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const ALLOWED_EXTS = new Set(['.pdf', '.dwg', '.xlsx', '.xls']);
const MAX_UPLOAD_BYTES = 20 * 1024 * 1024;

function sanitizeText(input: unknown, maxLen = 200): string {
  if (typeof input !== 'string') return '';
  return input.replace(/[\r\n\t]+/g, ' ').trim().slice(0, maxLen);
}

function sanitizeFilename(filename: string): string {
  const base = path.basename(filename);
  return base.replace(/[^a-zA-Z0-9а-яА-ЯёЁқғөүұһіәңҚҒӨҮҰҺІӘҢ._-]/g, '_').slice(0, 120);
}

function resolveFontPath(filename: string): string {
  const localFont = path.resolve(__dirname, 'src/assets/fonts', filename);
  if (fs.existsSync(localFont)) {
    return localFont;
  }
  const sysFont = path.resolve('/usr/share/fonts/truetype/dejavu', filename);
  return sysFont;
}

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: MAX_UPLOAD_BYTES,
    files: 1,
  },
  fileFilter: (_req, file, cb) => {
    const ext = path.extname(file.originalname).toLowerCase();
    if (!ALLOWED_EXTS.has(ext)) {
      cb(new Error('INVALID_FILE_TYPE'));
      return;
    }
    cb(null, true);
  },
});

function buildPresentationPdf(lang: 'ru' | 'kz'): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({
      size: 'A4',
      margin: 48,
      info: {
        Title:
          lang === 'kz'
            ? '«Астана Сервис Групп» ЖШС — Корпоративтік презентация'
            : 'ТОО «Астана Сервис Групп» — Корпоративная презентация',
        Author: 'ТОО «Астана Сервис Групп»',
      },
    });

    const chunks: Buffer[] = [];
    doc.on('data', (chunk: Buffer) => chunks.push(chunk));
    doc.on('end', () => resolve(Buffer.concat(chunks)));
    doc.on('error', reject);

    const fontRegular = resolveFontPath('DejaVuSans.ttf');
    const fontBold = resolveFontPath('DejaVuSans-Bold.ttf');
    doc.registerFont('Regular', fontRegular);
    doc.registerFont('Bold', fontBold);

    const copy =
      lang === 'kz'
        ? {
            kicker: 'ҚАЗАҚСТАН БОЙЫНША B2B ҚҰРЫЛЫС ЖӘНЕ БАС МЕРДІГЕРЛІК',
            company: '«Астана Сервис Групп» ЖШС',
            bin: 'БСН: 210140038340 | ҚҚС төлеуші',
            title: 'Бизнес пен девелоперлерге арналған сенімді құрылыс серіктесі',
            subtitle:
              'Коммерциялық және өнеркәсіптік нысандарды кілтке тапсыру арқылы құрылыс-монтаж жұмыстарын орындаймыз. Сметаны келісімшартта бекітеміз және мерзімдерді қаржылық кепілдікпен сақтаймыз.',
            statsTitle: 'НЕГІЗГІ КӨРСЕТКІШТЕР',
            stats: [
              ['12+', 'жыл B2B құрылыс саласындағы тәжірибе'],
              ['45 000+', 'м² тапсырылған коммерциялық аумақ'],
              ['100%', 'бекітілген сметаның қатаң сақталуы'],
              ['I / II', 'санатты құрылыс лицензиясы'],
            ],
            servicesTitle: 'ЖҰМЫСТЫҢ НЕГІЗГІ БАҒЫТТАРЫ',
            services: [
              '1. Бас мердігерлік — Алаңды дайындау мен қосалқы мердігерлерді үйлестіруден бастап нысанды пайдалануға беруге дейін толық басқару.',
              '2. Монолитті және қаңқалы жұмыстар — Темірбетон конструкцияларын, металл қаңқаларды, қоймалар мен өндірістік цехтарды тұрғызу.',
              '3. Инженерлік желілер мен коммуникациялар — Электрмен жабдықтау, желдету, сумен жабдықтау, жылыту және әлсіз токты желілер.',
              '4. Коммерциялық әрлеу (Fit-out) — Бизнес-орталықтарды, сауда алаңдарын және кеңселерді күрделі жөндеу.',
            ],
            projectsTitle: 'ІСКЕ АСЫРЫЛҒАН НЫСАНДАР',
            projects: [
              '• «Astana Hub Cargo» логистикалық кешені — 12 400 м² | 8 ай | Бас мердігерлік, металл қаңқа, инженерлік желілер',
              '• B+ санатты «Esil Plaza» бизнес-орталығы — 8 500 м² | 6 ай | Монолитті жұмыстар және коммерциялық Fit-out',
              '• «Saryarka Tech» өндірістік-қойма цехы — 6 200 м² | 5 ай | Өнеркәсіптік едендер, желдету, электрмен жабдықтау',
            ],
            directorTitle: 'БАСШЫЛЫҚ ЖӘНЕ БАЙЛАНЫС',
            director: 'Бас директор: Абишев Асхат Нуржанович',
            address: 'Мекенжайы: Астана қ., Нұра ауданы, Қайым Мұхамедханов көшесі, 8-үй, 615-кеңсе',
            contact: 'Телефон: +7 (701) 740-38-40 | E-mail: info@astanaservicegroup.kz',
          }
        : {
            kicker: 'B2B СТРОИТЕЛЬСТВО И ГЕНПОДРЯД ПО ВСЕМУ КАЗАХСТАНУ',
            company: 'ТОО «Астана Сервис Групп»',
            bin: 'БИН: 210140038340 | Плательщик НДС',
            title: 'Надежный строительный партнер для бизнеса и девелоперов',
            subtitle:
              'Выполняем строительно-монтажные работы, возведение коммерческих и промышленных объектов под ключ. Фиксируем смету в договоре и соблюдаем сроки с финансовой гарантией.',
            statsTitle: 'КЛЮЧЕВЫЕ ПОКАЗАТЕЛИ',
            stats: [
              ['12+', 'лет опыта в B2B-строительстве'],
              ['45 000+', 'м² сданных коммерческих площадей'],
              ['100%', 'соблюдение утвержденной сметы'],
              ['I / II', 'категория строительной лицензии'],
            ],
            servicesTitle: 'ОСНОВНЫЕ НАПРАВЛЕНИЯ РАБОТЫ',
            services: [
              '1. Генеральный подряд — Полное управление строительным процессом: от подготовки площадки до ввода объекта в эксплуатацию.',
              '2. Монолитные и каркасные работы — Возведение ЖБИ конструкций, металлокаркасов, складов и производственных цехов.',
              '3. Инженерные сети и коммуникации — Проектирование и монтаж электроснабжения, вентиляции, ВК, отопления и слаботочных сетей.',
              '4. Коммерческая отделка (Fit-out) — Капитальный ремонт и оснащение бизнес-центров, торговых площадей и офисов.',
            ],
            projectsTitle: 'РЕАЛИЗОВАННЫЕ ОБЪЕКТЫ',
            projects: [
              '• Логистический комплекс «Astana Hub Cargo» — 12 400 м² | 8 месяцев | Генподряд, металлокаркас, инженерные сети',
              '• Бизнес-центр класса B+ «Esil Plaza» — 8 500 м² | 6 месяцев | Монолитные работы и коммерческий Fit-out',
              '• Производственно-складской цех «Saryarka Tech» — 6 200 м² | 5 месяцев | Промышленные полы, вентиляция, электроснабжение',
            ],
            directorTitle: 'РУКОВОДСТВО И КОНТАКТЫ',
            director: 'Генеральный директор: Абишев Асхат Нуржанович',
            address: 'Адрес: г. Астана, район Нұра, ул. Кайыма Мухамедханова, д. 8, оф. 615',
            contact: 'Телефон: +7 (701) 740-38-40 | E-mail: info@astanaservicegroup.kz',
          };

    // Dark top corporate header block
    doc.rect(0, 0, doc.page.width, 98).fill('#14171A');
    doc.fillColor('#E63926').rect(48, 28, 32, 3).fill();
    doc
      .fillColor('#FFFFFF')
      .font('Bold')
      .fontSize(17)
      .text(copy.company, 48, 38);
    doc
      .fillColor('#868E96')
      .font('Regular')
      .fontSize(9.5)
      .text(copy.bin, 48, 62);

    // Hero headline block
    doc.y = 124;
    doc
      .fillColor('#E63926')
      .font('Bold')
      .fontSize(8.5)
      .text(copy.kicker, 48, doc.y);

    doc.moveDown(0.5);
    doc
      .fillColor('#14171A')
      .font('Bold')
      .fontSize(20)
      .text(copy.title, { width: 499 });

    doc.moveDown(0.5);
    doc
      .fillColor('#495057')
      .font('Regular')
      .fontSize(10.5)
      .text(copy.subtitle, { width: 499, lineGap: 3 });

    // Stats strip
    doc.moveDown(1.2);
    const statsTop = doc.y;
    doc
      .fillColor('#14171A')
      .font('Bold')
      .fontSize(9)
      .text(copy.statsTitle, 48, statsTop);

    const boxY = statsTop + 16;
    const boxW = 118;
    const gap = 9;
    copy.stats.forEach(([num, label], idx) => {
      const x = 48 + idx * (boxW + gap);
      doc.rect(x, boxY, boxW, 56).fillAndStroke('#F1F3F5', '#D8DEE4');
      doc
        .fillColor('#14171A')
        .font('Bold')
        .fontSize(15)
        .text(num, x + 10, boxY + 10, { width: boxW - 20 });
      doc
        .fillColor('#495057')
        .font('Regular')
        .fontSize(7.5)
        .text(label, x + 10, boxY + 30, { width: boxW - 20 });
    });

    // Services section
    doc.y = boxY + 74;
    doc
      .fillColor('#14171A')
      .font('Bold')
      .fontSize(10.5)
      .text(copy.servicesTitle, 48, doc.y);
    doc.moveDown(0.4);
    copy.services.forEach((line) => {
      doc
        .fillColor('#495057')
        .font('Regular')
        .fontSize(9.5)
        .text(line, 48, doc.y, { width: 499, lineGap: 2 });
      doc.moveDown(0.35);
    });

    // Completed projects
    doc.moveDown(0.5);
    doc
      .fillColor('#14171A')
      .font('Bold')
      .fontSize(10.5)
      .text(copy.projectsTitle, 48, doc.y);
    doc.moveDown(0.4);
    copy.projects.forEach((line) => {
      doc
        .fillColor('#495057')
        .font('Regular')
        .fontSize(9.5)
        .text(line, 48, doc.y, { width: 499, lineGap: 2 });
      doc.moveDown(0.35);
    });

    // Footer requisites box
    const footerY = 720;
    doc.rect(48, footerY, 499, 80).fillAndStroke('#F1F3F5', '#D8DEE4');
    doc
      .fillColor('#E63926')
      .font('Bold')
      .fontSize(8.5)
      .text(copy.directorTitle, 62, footerY + 12);
    doc
      .fillColor('#14171A')
      .font('Bold')
      .fontSize(10)
      .text(copy.director, 62, footerY + 26);
    doc
      .fillColor('#495057')
      .font('Regular')
      .fontSize(8.5)
      .text(copy.address, 62, footerY + 42);
    doc
      .fillColor('#14171A')
      .font('Bold')
      .fontSize(8.5)
      .text(copy.contact, 62, footerY + 56);

    doc.end();
  });
}

async function sendTelegramNotification(params: {
  name: string;
  company: string;
  phone: string;
  lang: 'ru' | 'kz';
  file?: Express.Multer.File;
}): Promise<boolean> {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;
  if (!token || !chatId) {
    return false;
  }

  const langTag = params.lang === 'kz' ? 'KZ (Қазақша)' : 'RU (Русский)';
  const caption = [
    `🏗 Новая B2B-заявка на расчет сметы [${langTag}]`,
    `Компания: ${params.company}`,
    `Контакт: ${params.name}`,
    `Телефон: ${params.phone}`,
    params.file ? `Файл: ${sanitizeFilename(params.file.originalname)}` : 'Файл: не прикреплен',
  ].join('\n');

  if (params.file) {
    const form = new FormData();
    form.append('chat_id', chatId);
    form.append('caption', caption);
    const blob = new Blob([new Uint8Array(params.file.buffer)], {
      type: params.file.mimetype || 'application/octet-stream',
    });
    form.append('document', blob, sanitizeFilename(params.file.originalname));

    const res = await fetch(`https://api.telegram.org/bot${token}/sendDocument`, {
      method: 'POST',
      body: form,
    });
    return res.ok;
  }

  const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: chatId,
      text: caption,
    }),
  });
  return res.ok;
}

async function sendEmailNotification(params: {
  name: string;
  company: string;
  phone: string;
  lang: 'ru' | 'kz';
  file?: Express.Multer.File;
}): Promise<boolean> {
  const host = process.env.SMTP_HOST;
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const to = process.env.LEAD_RECIPIENT_EMAIL || 'info@astanaservicegroup.kz';

  if (!host || !user || !pass) {
    return false;
  }

  const port = Number(process.env.SMTP_PORT || 587);
  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
  });

  const langTag = params.lang.toUpperCase();
  const textBody = [
    `Новая B2B-заявка на расчет сметы (${langTag})`,
    `Имя: ${params.name}`,
    `Компания: ${params.company}`,
    `Телефон: ${params.phone}`,
    `Язык формы: ${langTag}`,
    `Файл проекта: ${params.file ? sanitizeFilename(params.file.originalname) : 'Не прикреплен'}`,
  ].join('\n');

  await transporter.sendMail({
    from: `"Astana Service Group Web" <${user}>`,
    to,
    subject: `[${langTag}] Заявка на смету — ${params.company}`,
    text: textBody,
    attachments: params.file
      ? [
          {
            filename: sanitizeFilename(params.file.originalname),
            content: params.file.buffer,
          },
        ]
      : [],
  });

  return true;
}

async function startServer() {
  const app = express();

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true });
  });

  app.get('/api/presentation', async (req: Request, res: Response) => {
    try {
      const langParam = req.query.lang === 'kz' ? 'kz' : 'ru';
      const pdfBuffer = await buildPresentationPdf(langParam);
      const filename = `Astana_Service_Group_Presentation_${langParam.toUpperCase()}.pdf`;

      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
      res.setHeader('Content-Length', String(pdfBuffer.length));
      res.send(pdfBuffer);
    } catch (error) {
      console.error('PDF generation failed:', error);
      res.status(500).json({ error: 'PDF generation failed' });
    }
  });

  app.post(
    '/api/lead',
    (req: Request, res: Response, next: NextFunction) => {
      upload.single('projectFile')(req, res, (err: unknown) => {
        if (err instanceof multer.MulterError) {
          res.status(400).json({ error: err.code === 'LIMIT_FILE_SIZE' ? 'FILE_TOO_LARGE' : 'UPLOAD_ERROR' });
          return;
        }
        if (err instanceof Error && err.message === 'INVALID_FILE_TYPE') {
          res.status(400).json({ error: 'INVALID_FILE_TYPE' });
          return;
        }
        if (err) {
          res.status(400).json({ error: 'UPLOAD_FAILED' });
          return;
        }
        next();
      });
    },
    async (req: Request, res: Response) => {
      const name = sanitizeText(req.body?.name, 120);
      const company = sanitizeText(req.body?.company, 160);
      const phone = sanitizeText(req.body?.phone, 40);
      const lang = req.body?.lang === 'kz' ? 'kz' : 'ru';
      const file = req.file;

      const phoneDigits = phone.replace(/\D/g, '');
      if (name.length < 2 || company.length < 2 || phoneDigits.length !== 11 || !phoneDigits.startsWith('7')) {
        res.status(400).json({ error: 'VALIDATION_FAILED' });
        return;
      }

      const results = await Promise.allSettled([
        sendTelegramNotification({ name, company, phone, lang, file }),
        sendEmailNotification({ name, company, phone, lang, file }),
      ]);

      const telegramSent = results[0].status === 'fulfilled' && results[0].value;
      const emailSent = results[1].status === 'fulfilled' && results[1].value;

      res.status(200).json({
        ok: true,
        lang,
        channels: {
          telegram: telegramSent,
          email: emailSent,
        },
      });
    }
  );

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*all', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Fatal server startup error:', err);
  process.exit(1);
});
