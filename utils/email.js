import 'dotenv/config'
import nodemailer from 'nodemailer'

const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, EMAIL_FROM } = process.env

const smtpHost = SMTP_HOST
const smtpPort = Number(SMTP_PORT)
const smtpUser = SMTP_USER
const smtpPass = SMTP_PASS
const emailFrom = EMAIL_FROM

const transporter = nodemailer.createTransport({
  host: smtpHost,
  port: smtpPort,
  secure: smtpPort === 465,
  auth: {
    user: smtpUser,
    pass: smtpPass,
  },
})

export const sendEmail = async ({ to, subject, html, text }) => {
  if (!smtpHost || !smtpPort || !smtpUser || !smtpPass || !emailFrom) {
    throw new Error('Email configuration is missing. Set SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, and EMAIL_FROM in the environment.')
  }

  await transporter.sendMail({
    from: emailFrom,
    to,
    subject,
    html,
    text,
  })
}