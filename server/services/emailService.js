import nodemailer from 'nodemailer';
import smtpConfig from '../config/smtp.config.js';

let transporter = null;

function getTransporter() {
  if (!transporter) {
    transporter = nodemailer.createTransport(smtpConfig);
  }
  return transporter;
}

export async function sendEmail({ to, subject, text }) {
  if (!smtpConfig.auth.user || !smtpConfig.auth.pass) return;
  if (!to) return;
  await getTransporter().sendMail({
    from: smtpConfig.auth.user,
    to,
    subject,
    text,
  });
}
