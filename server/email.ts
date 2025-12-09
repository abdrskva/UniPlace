// server/email.ts
import "dotenv/config";
import nodemailer from "nodemailer";

const smtpHost = process.env.SMTP_HOST;
const smtpPort = Number(process.env.SMTP_PORT) || 465;
const smtpUser = process.env.SMTP_USER;
const smtpPass = process.env.SMTP_PASS;

let transporter: nodemailer.Transporter | null = null;

if (smtpHost && smtpUser && smtpPass) {
  transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpPort === 465, // true для 465, false для 587
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
  });
} else {
  console.warn("SMTP env vars not fully set, email sending is disabled");
}

export async function sendApplicationNotification(opts: {
  projectTitle: string;
  studentName: string;
}) {
  if (
    !transporter ||
    !process.env.NOTIFY_TEACHER ||
    !process.env.EMAIL_FROM
  ) {
    console.warn("Email config missing, skipping email send");
    return;
  }

  await transporter.sendMail({
    from: process.env.EMAIL_FROM,
    to: process.env.NOTIFY_TEACHER,
    subject: `Новая заявка на проект: ${opts.projectTitle}`,
    text: `Студент ${opts.studentName} подал(а) заявку на проект "${opts.projectTitle}".`,
  });
}