import { NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

const TEST_ALLOWED_EMAIL = 'rayccs@gmail.com'
const WHATSAPP_NUMBER = '56954679270'

function buildVetPromoHtml({ clinicaName = '' }) {
  const safeClinica = String(clinicaName || '').trim().slice(0, 60)
  const landingUrl = safeClinica
    ? `https://os.getnodepath.com/vet?clinica=${encodeURIComponent(safeClinica)}`
    : 'https://os.getnodepath.com/vet'

  const waText = safeClinica
    ? `Hola Raymond, vi el correo de Nodepath para ${safeClinica} y quiero reservar uno de los 2 cupos del piloto gratis de 15 días`
    : 'Hola Raymond, vi el correo de Nodepath para veterinarias y quiero reservar uno de los 2 cupos del piloto gratis de 15 días'
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waText)}`

  const greeting = safeClinica ? `Hola equipo de ${safeClinica},` : 'Hola,'

  return {
    landingUrl,
    whatsappUrl,
    subject: safeClinica
      ? `🐾 ${safeClinica}: atiende tu WhatsApp veterinario 24/7 y agenda horas en automático`
      : '🐾 Atiende tu WhatsApp veterinario 24/7 y agenda horas en automático (Piloto gratis 15 días)',
    text: [
      greeting,
      '',
      'Atiende tu WhatsApp veterinario 24/7 y agenda horas en automático.',
      '',
      'Con Nodepath, tu mismo WhatsApp responde precios de consultas, vacunas y peluquería en segundos (texto y audios) y agenda directo en tu Google Calendar verificado por Google.',
      '',
      '- Respuesta en menos de 5 segundos, 24/7 (noches y fines de semana)',
      '- Recordatorios 1 h antes y rescate automático de citas perdidas (No-Show)',
      '- Escudo de urgencias: jamás diagnostica y alerta de inmediato a tu equipo',
      '- Piloto 15 días gratis ($0), sin tarjeta y te lo dejamos configurado en 15 min',
      '',
      `Ver demo de 34 seg y activar piloto gratis: ${landingUrl}`,
      `O escribir directo por WhatsApp: ${whatsappUrl}`
    ].join('\n'),
    html: `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Nodepath para Clínicas Veterinarias</title>
</head>
<body style="margin:0; padding:0; background-color:#07070E; font-family:'Helvetica Neue', Helvetica, Arial, sans-serif; color:#F8FAFC;">
  <div style="display:none; max-height:0; overflow:hidden; opacity:0; color:transparent;">
    Responde precios, vacunas y audios de WhatsApp en segundos y agenda directo en Google Calendar. Piloto gratis de 15 días sin tarjeta.
  </div>

  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#07070E; padding:32px 14px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" border="0" style="max-width:600px; width:100%; background-color:#10111A; border:1px solid #23253A; border-radius:20px; overflow:hidden;">

          <tr>
            <td style="height:4px; background:linear-gradient(90deg, #8B5CF6 0%, #EC4899 55%, #25D366 100%); font-size:0; line-height:0;">&nbsp;</td>
          </tr>

          <tr>
            <td style="padding:28px 32px 12px 32px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td align="left" style="vertical-align:middle;">
                    <a href="${landingUrl}" target="_blank" style="text-decoration:none; color:#FFFFFF; font-size:22px; font-weight:800; letter-spacing:-0.6px;">
                      <span style="color:#A78BFA;">&#9670;</span> nodepath
                    </a>
                  </td>
                  <td align="right" style="vertical-align:middle;">
                    <span style="display:inline-block; background-color:#1E1635; border:1px solid #6D28D9; color:#E9D5FF; font-size:11px; font-weight:700; padding:5px 12px; border-radius:999px; letter-spacing:0.4px;">
                      &#9679; PILOTO GRATIS &middot; 2 CUPOS
                    </span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <tr>
            <td style="padding:18px 32px 8px 32px;">
              <p style="margin:0 0 10px 0; font-size:14px; color:#A78BFA; font-weight:700;">${greeting}</p>
              <h1 style="margin:0 0 14px 0; font-size:28px; line-height:1.2; font-weight:800; color:#FFFFFF; letter-spacing:-0.5px;">
                Atiende tu WhatsApp veterinario 24/7 y <span style="color:#F472B6;">agenda horas en automático</span>
              </h1>
              <p style="margin:0; font-size:15px; line-height:1.65; color:#CBD5E1;">
                Entre consultas, recepción llena, o fuera de horario, cada minuto sin responder hace que el cliente termine agendando en otra clínica.
              </p>
              <p style="margin:12px 0 0 0; font-size:15px; line-height:1.65; color:#CBD5E1;">
                Con <strong style="color:#FFFFFF;">Nodepath</strong>, tu mismo WhatsApp responde precios de consultas, vacunas y peluquería en segundos — incluso notas de voz — y agenda directo en tu Google Calendar.
              </p>
            </td>
          </tr>

          <tr>
            <td align="center" style="padding:24px 32px 12px 32px;">
              <a href="${landingUrl}" target="_blank" style="display:inline-block; background-color:#25D366; color:#041311; text-decoration:none; font-size:16px; font-weight:800; padding:16px 34px; border-radius:12px; letter-spacing:-0.2px;">
                Ver demo de 34 seg y activar piloto gratis &rarr;
              </a>
              <p style="margin:10px 0 0 0; font-size:12px; color:#94A3B8;">
                &#10003; 15 días gratis ($0) &nbsp;&middot;&nbsp; &#10003; Sin tarjeta &nbsp;&middot;&nbsp; &#10003; Te lo dejamos listo en 15 min
              </p>
            </td>
          </tr>

          <tr>
            <td style="padding:12px 32px;">
              <div style="height:1px; background-color:#1E2033;"></div>
            </td>
          </tr>

          <tr>
            <td style="padding:8px 32px 16px 32px;">
              <p style="margin:0 0 16px 0; font-size:12px; font-weight:800; text-transform:uppercase; letter-spacing:1.2px; color:#A78BFA;">
                Lo que hace por tu clínica desde el día 1
              </p>

              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin-bottom:12px; background-color:#151726; border:1px solid #23263B; border-radius:12px;">
                <tr>
                  <td style="padding:14px 16px;">
                    <div style="font-size:14px; font-weight:700; color:#FFFFFF; margin-bottom:4px;">&#9889; Responde texto y audios en menos de 5 segundos</div>
                    <div style="font-size:13px; line-height:1.5; color:#CBD5E1;">Entrega valores de consultas, vacunas y baños, pidiendo especie (perro/gato) y peso antes de agendar.</div>
                  </td>
                </tr>
              </table>

              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin-bottom:12px; background-color:#151726; border:1px solid #23263B; border-radius:12px;">
                <tr>
                  <td style="padding:14px 16px;">
                    <div style="font-size:14px; font-weight:700; color:#FFFFFF; margin-bottom:4px;">&#128197; Agenda real en Google Calendar (Verificado por Google)</div>
                    <div style="font-size:13px; line-height:1.5; color:#CBD5E1;">Envía recordatorios 1 hora antes y, si un paciente falta (No-Show), le escribe automáticamente para reagendar.</div>
                  </td>
                </tr>
              </table>

              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="margin-bottom:12px; background-color:#151726; border:1px solid #23263B; border-radius:12px;">
                <tr>
                  <td style="padding:14px 16px;">
                    <div style="font-size:14px; font-weight:700; color:#FFFFFF; margin-bottom:4px;">&#128737;&#65039; Escudo anti-errores y derivación de urgencias</div>
                    <div style="font-size:13px; line-height:1.5; color:#CBD5E1;">Jamás da diagnósticos médicos ni inventa precios; si detecta una urgencia, alerta de inmediato a tu equipo.</div>
                  </td>
                </tr>
              </table>

              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#151726; border:1px solid #23263B; border-radius:12px;">
                <tr>
                  <td style="padding:14px 16px;">
                    <div style="font-size:14px; font-weight:700; color:#FFFFFF; margin-bottom:4px;">&#128241; Tu mismo número de WhatsApp conectado por QR</div>
                    <div style="font-size:13px; line-height:1.5; color:#CBD5E1;">Mantienes el control total en tu celular y puedes intervenir manualmente cuando quieras.</div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <tr>
            <td style="padding:12px 32px 28px 32px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#18132B; border:1px solid #7C3AED; border-radius:16px;">
                <tr>
                  <td align="center" style="padding:24px 20px;">
                    <div style="font-size:12px; font-weight:800; letter-spacing:1px; text-transform:uppercase; color:#C4B5FD; margin-bottom:6px;">
                      Piloto gratuito para clínicas veterinarias
                    </div>
                    <div style="font-size:34px; font-weight:800; color:#FFFFFF; line-height:1.1; margin-bottom:8px;">
                      $0 <span style="font-size:15px; font-weight:600; color:#A78BFA;">/ 15 días gratis</span>
                    </div>
                    <p style="margin:0 0 18px 0; font-size:13px; line-height:1.55; color:#CBD5E1;">
                      Nos pasas tus horarios y servicios en 5 minutos por WhatsApp y nosotros dejamos tu asistente configurado y probado sin costo.
                    </p>
                    <a href="${landingUrl}" target="_blank" style="display:inline-block; background-color:#8B5CF6; color:#FFFFFF; text-decoration:none; font-size:15px; font-weight:800; padding:14px 28px; border-radius:10px;">
                      Ver demo y activar piloto gratis &rarr;
                    </a>
                    <div style="margin-top:14px;">
                      <a href="${whatsappUrl}" target="_blank" style="color:#4ADE80; font-size:13px; font-weight:700; text-decoration:underline;">
                        O escríbenos directo por WhatsApp para reservar tu cupo
                      </a>
                    </div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <tr>
            <td align="center" style="padding:18px 32px 26px 32px; background-color:#0B0C14; border-top:1px solid #1E2033;">
              <p style="margin:0 0 6px 0; font-size:12px; color:#94A3B8;">
                <strong style="color:#E2E8F0;">Nodepath</strong> &middot; Asistentes IA para Clínicas Veterinarias
              </p>
              <p style="margin:0; font-size:11px; color:#64748B;">
                <a href="${landingUrl}" style="color:#A78BFA; text-decoration:none;">os.getnodepath.com/vet</a>
                &nbsp;&middot;&nbsp;
                <a href="https://nodepath.cl" style="color:#94A3B8; text-decoration:none;">nodepath.cl</a>
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`
  }
}

export async function POST(request) {
  try {
    const body = await request.json().catch(() => ({}))
    const to = String(body.to || TEST_ALLOWED_EMAIL).trim().toLowerCase()
    const clinicaName = body.clinicaName || ''

    // Seguridad: sin clave admin, solo permite enviar pruebas a rayccs@gmail.com
    const adminKey = request.headers.get('x-admin-key') || ''
    const isAuthorizedAdmin = Boolean(process.env.NEXTAUTH_SECRET && adminKey === process.env.NEXTAUTH_SECRET)
    if (to !== TEST_ALLOWED_EMAIL && !isAuthorizedAdmin) {
      return NextResponse.json(
        { success: false, message: 'No autorizado para enviar a destinatarios externos sin x-admin-key' },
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

    const { subject, text, html, landingUrl } = buildVetPromoHtml({ clinicaName })

    const info = await transporter.sendMail({
      from: `"Nodepath Veterinarias" <${from}>`,
      to,
      subject,
      text,
      html
    })

    return NextResponse.json({
      success: true,
      to,
      landingUrl,
      messageId: info.messageId
    })
  } catch (err) {
    console.error('[VetPromoMailer] Error:', err)
    return NextResponse.json(
      { success: false, message: err?.message || 'Error enviando correo' },
      { status: 500 }
    )
  }
}
