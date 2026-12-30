import { NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

const ALLOWED_FOLLOWUP_RECIPIENTS = new Set([
  'rayccs@gmail.com',
  'centroveterinario@hundeland.cl',
  'hola@veterinariaelabrazo.cl',
  'antcospa@gmail.com',
  'hvm.admi@gmail.com',
  'contacto@vetsantagema.cl'
])

export async function POST(request) {
  try {
    const body = await request.json().catch(() => ({}))
    const to = String(body.to || '').trim().toLowerCase()
    const subject = String(body.subject || '').trim()
    const text = String(body.text || '').trim()
    const senderName = String(body.senderName || 'Raymond · Nodepath').trim().slice(0, 60)

    if (!to || !subject || !text) {
      return NextResponse.json(
        { success: false, message: 'Faltan campos requeridos: to, subject, text' },
        { status: 400 }
      )
    }

    // Seguridad: solo permite enviar a los destinatarios autorizados de la campaña o con x-admin-key válido
    const adminKey = request.headers.get('x-admin-key') || ''
    const isAuthorizedAdmin = Boolean(process.env.NEXTAUTH_SECRET && adminKey === process.env.NEXTAUTH_SECRET)
    if (!ALLOWED_FOLLOWUP_RECIPIENTS.has(to) && !isAuthorizedAdmin) {
      return NextResponse.json(
        { success: false, message: 'Destinatario no autorizado para envío de seguimiento' },
        { status: 403 }
      )
    }

    const host = process.env.SMTP_HOST || 'smtp.gmail.com'
    const port = Number(process.env.SMTP_PORT) || 465
    const user = process.env.SMTP_USER
    const pass = process.env.SMTP_PASSWORD || process.env.SMTP_PASS
    const from = process.env.SMTP_FROM || user

    if (!user || !pass) {
      return NextResponse.json(
        { success: false, message: 'Variables SMTP_USER / SMTP_PASSWORD no configuradas en el servidor' },
        { status: 500 }
      )
    }

    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass }
    })

    // Envío 100% en texto plano (sin plantilla HTML de folleto, sin banners ni botones)
    // para máxima entregabilidad en bandeja Principal y aspecto humano 1 a 1.
    const info = await transporter.sendMail({
      from: `"${senderName}" <${from}>`,
      to,
      subject,
      text
    })

    return NextResponse.json({
      success: true,
      to,
      from: `${senderName} <${from}>`,
      subject,
      format: 'text/plain',
      messageId: info.messageId
    })
  } catch (err) {
    console.error('[VetFollowupMailer] Error:', err)
    return NextResponse.json(
      { success: false, message: err?.message || 'Error enviando correo de seguimiento' },
      { status: 500 }
    )
  }
}
