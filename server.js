require('dotenv').config();
const express = require('express');
const cors = require('cors');
const nodemailer = require('nodemailer');
const { Pool } = require('pg');

console.log('🏁 [СТАРТ] Инициализация сервера...');

const app = express();
app.use(cors());
app.use(express.json());

// Хранилище кодов в памяти: email → { code, expiresAt, verified }
const verificationCodes = new Map();

// ─── Подключение к PostgreSQL ───
const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_NAME,
  password: process.env.DB_PASSWORD,
  port: parseInt(process.env.DB_PORT, 10) || 5432,
});

pool.query('SELECT 1', (err) => {
  if (err) {
    console.error('❌ [DB] Не удалось подключиться:', err.message);
  } else {
    console.log('✅ [DB] База доступна');
  }
});

// ─── Почта: транспортер создаём один раз ───
const transporter = nodemailer.createTransport({
  host: process.env.GMAIL_HOST || 'smtp.gmail.com',
  port: 465,            // 587 часто блокируется провайдером (ошибка EACCES)
  secure: true,         // для порта 465 — SSL
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_PASS, // App Password (16 символов), не обычный пароль
  },
});

// ─── Очистка просроченных кодов раз в минуту ───
setInterval(() => {
  const now = Date.now();
  for (const [email, data] of verificationCodes) {
    if (now > data.expiresAt) verificationCodes.delete(email);
  }
}, 60 * 1000);

app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'Сервер работает, PostgreSQL подключён' });
});

// ─── 1. ОТПРАВКА КОДА ───
// ─── 1. ОТПРАВКА КОДА ───
app.post('/send-verification-code', async (req, res) => {
  const { email } = req.body;

  if (!email || typeof email !== 'string' || !email.includes('@')) {
    return res.status(400).json({ error: 'Некорректный email' });
  }

  // ЗАЩИТА ОТ ДУБЛЕЙ: если код для этого email запрошен
  // меньше 30 секунд назад — новое письмо НЕ отправляем
  const existing = verificationCodes.get(email);
  if (existing && existing.sentAt && Date.now() - existing.sentAt < 30 * 1000) {
    console.log('⏭️ [ШАГ 1] Повторный запрос меньше чем через 30 сек — письмо не дублируем');
    return res.json({ success: true, message: 'Код уже отправлен на почту!' });
  }

  const code = Math.floor(100000 + Math.random() * 900000).toString();
  verificationCodes.set(email, {
    code,
    sentAt: Date.now(),                      // ← время отправки письма
    expiresAt: Date.now() + 10 * 60 * 1000,  // живёт 10 минут
  });
  console.log('📧 [ШАГ 1] Код для', email, ':', code);

  try {
    await transporter.sendMail({
      from: `"Теннисный клуб" <${process.env.GMAIL_USER}>`,
      to: email,
      subject: 'Код подтверждения для регистрации',
      text: `Ваш код подтверждения: ${code}\n\nОн действителен 10 минут.\n\nЕсли вы не запрашивали код — просто проигнорируйте это письмо.`,
    });
    console.log('✅ [ШАГ 1] Письмо отправлено на:', email);
    res.json({ success: true, message: 'Код отправлен на почту!' });
  } catch (error) {
    console.error('❌ [ШАГ 1] Ошибка SMTP:', error.message);
    res.status(500).json({ error: 'Не удалось отправить письмо: ' + error.message });
  }
});


// ─── 2. ПРОВЕРКА КОДА ───
app.post('/verify-code', (req, res) => {
  const { email, code } = req.body;

  if (!email || !code) {
    return res.status(400).json({ success: false, error: 'Email и код обязательны' });
  }

  const data = verificationCodes.get(email);

  if (!data) {
    return res.status(400).json({ success: false, error: 'Код не запрашивался или истёк' });
  }
  if (Date.now() > data.expiresAt) {
    verificationCodes.delete(email);
    return res.status(400).json({ success: false, error: 'Срок действия кода истёк' });
  }
  if (data.code !== code.toString()) {
    return res.status(400).json({ success: false, error: 'Неверный код' });
  }

  // Код верный — помечаем email как подтверждённый (код пока не удаляем,
  // чтобы пользователь мог перезаписаться, если шаг /register упадёт)
  data.verified = true;
  console.log('✅ [ШАГ 2] Код верный для', email);
  res.json({ success: true, message: 'Код верный!' });
});

// ─── 3. РЕГИСТРАЦИЯ (сохранение в PostgreSQL, без пароля) ───
app.post('/register', async (req, res) => {
  console.log('📝 [ШАГ 3] Тело запроса:', req.body);

  const { fullName, phone, email, birthDate } = req.body;

  if (!fullName || !phone || !email || !birthDate) {
    const missing = [];
    if (!fullName) missing.push('fullName');
    if (!phone) missing.push('phone');
    if (!email) missing.push('email');
    if (!birthDate) missing.push('birthDate');
    return res.status(400).json({ error: 'Заполните все поля', missing });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ error: 'Неверный формат email' });
  }

  const data = verificationCodes.get(email);
  if (!data || !data.verified) {
    return res.status(403).json({ error: 'Email не подтверждён. Пройдите проверку кода' });
  }

  let formattedDate = birthDate;
  if (birthDate.includes('.')) {
    const [day, month, year] = birthDate.split('.');
    formattedDate = `${year}-${month}-${day}`;
  }

  try {
    const existing = await pool.query('SELECT id FROM users WHERE email = $1', [email]);
    if (existing.rows.length > 0) {
      return res.status(409).json({ error: 'Пользователь с таким email уже существует' });
    }

    const result = await pool.query(
      `INSERT INTO users (full_name, phone, email, birth_date)
       VALUES ($1, $2, $3, $4)
       RETURNING id`,
      [fullName, phone, email, formattedDate]
    );

    verificationCodes.delete(email);

    console.log('✅ [ШАГ 3] Пользователь сохранён, id =', result.rows[0].id);
    res.status(201).json({
      success: true,
      message: 'Регистрация завершена!',
      user_id: result.rows[0].id,
    });
  } catch (err) {
    console.error('❌ [ШАГ 3] Ошибка записи в БД:', err.message);
    res.status(500).json({ error: 'Ошибка при сохранении пользователя' });
  }
});

// ─── Выгрузка пользователей для 1С ───
app.get('/api/users', async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT full_name, phone, email, birth_date, created_at
       FROM users ORDER BY id`
    );
    res.json(result.rows.map(r => ({
      fullName:  r.full_name,
      phone:     r.phone,
      email:     r.email,
      birthDate: r.birth_date,
      createdAt: r.created_at,
    })));
  } catch (err) {
    console.error('❌ [1С] Ошибка выгрузки:', err.message);
    res.status(500).json({ error: 'Ошибка выгрузки' });
  }
});


// ─── Запуск ───
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Сервер запущен на http://localhost:${PORT}`);
  console.log('Эндпоинты: POST /send-verification-code, POST /verify-code, POST /register');
});
