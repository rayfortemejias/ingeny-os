import { NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

const TEST_ALLOWED_EMAIL = 'rayccs@gmail.com'
const ALLOWED_RECIPIENTS = new Set([
  TEST_ALLOWED_EMAIL,
  'angiecv2022@gmail.com',
  'centroveterinario@hundeland.cl',
  'hola@veterinariaelabrazo.cl',
  'veterinariaelabrazo@gmail.com',
  'hvm.admi@gmail.com',
  'antcospa@gmail.com',
  'contacto@vetsantagema.cl'
])
const WHATSAPP_NUMBER = '56954679270'

function buildVetPromoEmail({ clinicaName = '', greeting: customGreeting = '' } = {}) {
  const safeClinica = String(clinicaName || '').trim().slice(0, 60)
  const landingUrl = safeClinica
    ? `https://os.getnodepath.com/vet?clinica=${encodeURIComponent(safeClinica)}`
    : 'https://os.getnodepath.com/vet'

  const waText = safeClinica
    ? `Hola Raymond, vi el correo de Nodepath para ${safeClinica} y quiero reservar uno de los 2 cupos del piloto de 15 días`
    : 'Hola Raymond, vi el correo de Nodepath para veterinarias y quiero reservar uno de los 2 cupos del piloto de 15 días'
  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(waText)}`

  const safeCustomGreeting = String(customGreeting || '').trim().slice(0, 80)
  const greeting = safeCustomGreeting || (safeClinica ? `Hola ${safeClinica},` : 'Hola,')
  const subject = safeClinica
    ? `Agenda por WhatsApp 24/7 — ${safeClinica}`
    : 'Agenda por WhatsApp 24/7 — tu clínica veterinaria'

  const text = [
    greeting,
    '',
    'Soy Raymond Forte, de Nodepath.',
    '',
    'Entre consultas, recepción llena o fuera de horario, cada minuto sin responder en WhatsApp hace que el cliente termine agendando en otra clínica.',
    '',
    'Con Nodepath, tu mismo número de WhatsApp atiende 24/7 y agenda horas directo en tu Google Calendar:',
    '- Responde precios de consultas, vacunas y baños en menos de 5 segundos (texto y audios).',
    '- Agenda en Google Calendar (verificado por Google), envía recordatorios 1 h antes y rescata inasistencias.',
    '- Escudo de urgencias: jamás diagnostica y alerta de inmediato a tu equipo. Mantienes el control total.',
    '',
    'Estamos abriendo 2 cupos de piloto de 15 días sin costo ($0, sin tarjeta), con configuración llave en mano en 15 minutos.',
    '',
    `Ver demo de 34 segundos: ${landingUrl}`,
    `O escríbeme directo por WhatsApp: ${whatsappUrl}`,
    '',
    'Quedo atento si quieres que lo revisemos en 5 minutos o activemos una prueba en tu clínica.',
    '',
    'Un abrazo,',
    'Raymond Forte',
    'Dirección Comercial · Nodepath',
    'raymond.forte@ingenylabs.com · https://os.getnodepath.com/vet'
  ].join('\n')

  const html = `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta http-equiv="X-UA-Compatible" content="IE=edge" />
  <title>${subject}</title>
  <style>
    @media only screen and (max-width: 600px) {
      .email-shell { padding: 16px 10px !important; }
      .email-pad { padding-left: 20px !important; padding-right: 20px !important; }
      .hero-title { font-size: 22px !important; line-height: 1.25 !important; }
      .cta-btn { display: block !important; width: 100% !important; box-sizing: border-box !important; text-align: center !important; padding: 14px 18px !important; }
      .brand-meta { display: block !important; text-align: left !important; padding-top: 6px !important; }
    }
  </style>
</head>
<body style="margin:0; padding:0; background-color:#F4F6FA; font-family:-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; color:#1E293B; -webkit-text-size-adjust:100%; -ms-text-size-adjust:100%;">
  <div style="display:none; max-height:0; overflow:hidden; opacity:0; color:transparent; mso-hide:all;">
    Responde valores y filtra consultas repetitivas en segundos mientras tu equipo atiende&#847;&zwnj;&nbsp;&#8199;&shy;&#847;&zwnj;&nbsp;&#8199;&shy;&#847;&zwnj;&nbsp;&#8199;&shy;&#847;&zwnj;&nbsp;&#8199;&shy;&#847;&zwnj;&nbsp;&#8199;&shy;&#847;&zwnj;&nbsp;&#8199;&shy;&#847;&zwnj;&nbsp;&#8199;&shy;&#847;&zwnj;&nbsp;&#8199;&shy;
  </div>

  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" class="email-shell" style="background-color:#F4F6FA; padding:28px 14px;">
    <tr>
      <td align="center">
        <table role="presentation" width="580" cellspacing="0" cellpadding="0" border="0" style="max-width:580px; width:100%; background-color:#FFFFFF; border:1px solid #E2E8F0; border-radius:16px; overflow:hidden; box-shadow:0 4px 20px rgba(15, 23, 42, 0.05);">

          <!-- Acento superior limpio -->
          <tr>
            <td style="height:4px; background:linear-gradient(90deg, #7C3AED 0%, #EC4899 55%, #16A34A 100%); font-size:0; line-height:0;">&nbsp;</td>
          </tr>

          <!-- Cabecera clara -->
          <tr>
            <td class="email-pad" style="padding:24px 32px 16px 32px; border-bottom:1px solid #F1F5F9;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td align="left" style="vertical-align:middle;">
                    <a href="${landingUrl}" target="_blank" style="text-decoration:none; color:#0F172A; font-size:21px; font-weight:800; letter-spacing:-0.5px;">
                      <span style="color:#7C3AED;">&#9670;</span> nodepath
                    </a>
                  </td>
                  <td align="right" class="brand-meta" style="vertical-align:middle;">
                    <span style="display:inline-block; background-color:#F5F3FF; border:1px solid #DDD6FE; color:#6D28D9; font-size:11px; font-weight:700; padding:4px 10px; border-radius:999px;">
                      Clínicas Veterinarias
                    </span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Cuerpo principal conciso -->
          <tr>
            <td class="email-pad" style="padding:24px 32px 8px 32px;">
              <p style="margin:0 0 12px 0; font-size:15px; line-height:1.5; color:#334155;">${greeting}</p>
              <h1 class="hero-title" style="margin:0 0 14px 0; font-size:25px; line-height:1.25; font-weight:800; color:#0F172A; letter-spacing:-0.4px;">
                Atiende tu WhatsApp veterinario 24/7 y agenda horas en automático
              </h1>
              <p style="margin:0 0 14px 0; font-size:15px; line-height:1.6; color:#475569;">
                Entre consultas, recepción llena o fuera de horario, cada minuto sin responder hace que el cliente termine agendando en otra clínica.
              </p>
              <p style="margin:0; font-size:15px; line-height:1.6; color:#475569;">
                En <strong style="color:#0F172A;">Nodepath</strong> conectamos tu mismo WhatsApp por QR para responder precios, entender audios y agendar directo en tu Google Calendar.
              </p>
            </td>
          </tr>

          <!-- 3 puntos clave compactos -->
          <tr>
            <td class="email-pad" style="padding:18px 32px 10px 32px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#F8FAFC; border:1px solid #E2E8F0; border-radius:12px;">
                <tr>
                  <td style="padding:16px 18px;">
                    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                      <tr>
                        <td style="padding-bottom:10px; font-size:14px; line-height:1.5; color:#334155;">
                          <strong style="color:#16A34A;">&#10003;</strong>&nbsp;
                          <strong style="color:#0F172A;">Responde texto y audios en &lt; 5 seg:</strong> valores de consultas, vacunas y baños, pidiendo especie y peso antes de agendar.
                        </td>
                      </tr>
                      <tr>
                        <td style="padding-bottom:10px; font-size:14px; line-height:1.5; color:#334155;">
                          <strong style="color:#16A34A;">&#10003;</strong>&nbsp;
                          <strong style="color:#0F172A;">Agenda real en Google Calendar (Verificado):</strong> recordatorios 1 h antes y rescate automático si un paciente falta.
                        </td>
                      </tr>
                      <tr>
                        <td style="font-size:14px; line-height:1.5; color:#334155;">
                          <strong style="color:#16A34A;">&#10003;</strong>&nbsp;
                          <strong style="color:#0F172A;">Control total y escudo de urgencias:</strong> jamás diagnostica, alerta a tu equipo al instante y puedes intervenir cuando quieras.
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Caja de piloto + CTA clara -->
          <tr>
            <td class="email-pad" style="padding:14px 32px 22px 32px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#F5F3FF; border:1px solid #DDD6FE; border-radius:14px;">
                <tr>
                  <td align="center" style="padding:20px 20px;">
                    <div style="font-size:12px; font-weight:700; text-transform:uppercase; letter-spacing:0.8px; color:#6D28D9; margin-bottom:6px;">
                      Piloto de 15 días sin costo · Solo 2 cupos esta semana
                    </div>
                    <p style="margin:0 0 16px 0; font-size:14px; line-height:1.5; color:#334155;">
                      Sin tarjeta y sin cambiar tu número. Nos pasas tus horarios y valores en 5 minutos y lo dejamos configurado por ti.
                    </p>
                    <a href="${landingUrl}" target="_blank" class="cta-btn" style="display:inline-block; background-color:#7C3AED; color:#FFFFFF; text-decoration:none; font-size:15px; font-weight:700; padding:13px 28px; border-radius:10px;">
                      Ver demo de 34 segundos &rarr;
                    </a>
                    <div style="margin-top:12px;">
                      <a href="${whatsappUrl}" target="_blank" style="color:#15803D; font-size:13px; font-weight:700; text-decoration:underline;">
                        O escríbeme directo por WhatsApp para reservar un cupo
                      </a>
                    </div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Cierre humano + Firma -->
          <tr>
            <td class="email-pad" style="padding:4px 32px 26px 32px;">
              <p style="margin:0 0 16px 0; font-size:14px; line-height:1.6; color:#475569;">
                Quedo atento si quieres que lo revisemos en 5 minutos o activemos una prueba en tu clínica.
              </p>
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="border-top:1px solid #E2E8F0; padding-top:14px;">
                <tr>
                  <td style="padding-top:14px;">
                    <div style="font-size:15px; font-weight:800; color:#0F172A; line-height:1.3;">Raymond Forte</div>
                    <div style="font-size:13px; font-weight:600; color:#6D28D9; line-height:1.4; margin-top:2px;">
                      Dirección Comercial &middot; Nodepath
                    </div>
                    <div style="font-size:12px; color:#64748B; line-height:1.5; margin-top:4px;">
                      <a href="mailto:raymond.forte@ingenylabs.com" style="color:#475569; text-decoration:none;">raymond.forte@ingenylabs.com</a>
                      &nbsp;&middot;&nbsp;
                      <a href="${landingUrl}" target="_blank" style="color:#7C3AED; text-decoration:none;">os.getnodepath.com/vet</a>
                      &nbsp;&middot;&nbsp;
                      <a href="https://nodepath.cl" target="_blank" style="color:#64748B; text-decoration:none;">nodepath.cl</a>
                    </div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`

  return {
    landingUrl,
    whatsappUrl,
    greeting,
    subject,
    text,
    html
  }
}

export async function POST(request) {
  try {
    const body = await request.json().catch(() => ({}))
    const to = String(body.to || TEST_ALLOWED_EMAIL).trim().toLowerCase()
    const clinicaName = body.clinicaName || ''
    const customGreeting = body.greeting || ''

    // Seguridad: sin clave admin, solo permite enviar a destinatarios explícitamente autorizados
    const adminKey = request.headers.get('x-admin-key') || ''
    const isAuthorizedAdmin = Boolean(process.env.NEXTAUTH_SECRET && adminKey === process.env.NEXTAUTH_SECRET)
    if (!ALLOWED_RECIPIENTS.has(to) && !isAuthorizedAdmin) {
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

    const { subject, text, html, landingUrl, greeting } = buildVetPromoEmail({ clinicaName, greeting: customGreeting })

    const info = await transporter.sendMail({
      from: `"Raymond de Nodepath" <${from}>`,
      to,
      subject,
      text,
      html
    })

    return NextResponse.json({
      success: true,
      to,
      greeting,
      subject,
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
