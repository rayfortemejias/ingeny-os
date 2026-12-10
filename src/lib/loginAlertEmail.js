import nodemailer from 'nodemailer'

const ALERT_RECIPIENT = process.env.LOGIN_ALERT_EMAIL || 'rayccs@gmail.com'

/**
 * Envía un correo de aviso a rayccs@gmail.com cada vez que alguien inicia login
 * en la plataforma, sin importar el método (Google, Magic Link, Credenciales, etc.).
 * Nunca lanza excepciones para no interrumpir el flujo de autenticación.
 */
export async function sendLoginAlertEmail({ email, name = '', method = 'Desconocido', stage = 'Inicio de sesión' }) {
  try {
    if (!process.env.SMTP_HOST) {
      console.warn('[LoginAlert] SMTP_HOST no configurado; se omite envío de alerta.')
      return
    }

    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT) || 587,
      secure: Number(process.env.SMTP_PORT) === 465,
      connectionTimeout: 5000,
      greetingTimeout: 5000,
      socketTimeout: 5000,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASSWORD
      }
    })

    const timestamp = new Intl.DateTimeFormat('es-CL', {
      dateStyle: 'medium',
      timeStyle: 'medium',
      timeZone: 'America/Santiago'
    }).format(new Date())

    const appUrl = process.env.NEXTAUTH_URL || 'https://os.getnodepath.com'
    const safeEmail = email || 'No proporcionado'
    const safeName = name || (safeEmail.includes('@') ? safeEmail.split('@')[0] : 'Usuario')

    const subject = `🔔 Nuevo login en Nodepath: ${safeEmail} (${method})`
    const text = [
      `Se ha registrado un nuevo acceso en Nodepath.`,
      ``,
      `Evento: ${stage}`,
      `Correo: ${safeEmail}`,
      `Nombre: ${safeName}`,
      `Método: ${method}`,
      `Fecha/Hora (Chile): ${timestamp}`,
      `Plataforma: ${appUrl}`
    ].join('\n')

    const html = `
      <div style="font-family: 'Inter', Helvetica, Arial, sans-serif; max-width: 560px; margin: 0 auto; background-color: #0B1120; color: #F8FAFC; padding: 32px; border-radius: 12px; border: 1px solid #1E293B;">
        <div style="margin-bottom: 20px;">
          <span style="display: inline-block; background-color: rgba(16, 185, 129, 0.15); color: #34D399; border: 1px solid rgba(16, 185, 129, 0.35); font-size: 12px; font-weight: 700; padding: 4px 12px; border-radius: 999px;">
            ALERTA DE ACCESO · NODEPATH
          </span>
          <h2 style="color: #FFFFFF; font-size: 20px; font-weight: 700; margin: 14px 0 4px 0;">
            ${stage}
          </h2>
          <p style="color: #94A3B8; font-size: 13px; margin: 0;">${timestamp} (Hora Chile)</p>
        </div>

        <div style="background-color: #131C31; border-radius: 8px; padding: 20px; border: 1px solid #26334D;">
          <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
            <tr>
              <td style="padding: 8px 0; color: #94A3B8; width: 130px;">Correo</td>
              <td style="padding: 8px 0; color: #FFFFFF; font-weight: 600;">${safeEmail}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #94A3B8;">Nombre</td>
              <td style="padding: 8px 0; color: #E2E8F0;">${safeName}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #94A3B8;">Método</td>
              <td style="padding: 8px 0; color: #38BDF8; font-weight: 600;">${method}</td>
            </tr>
            <tr>
              <td style="padding: 8px 0; color: #94A3B8;">Entorno</td>
              <td style="padding: 8px 0; color: #CBD5E1;">${appUrl}</td>
            </tr>
          </table>
        </div>
      </div>
    `

    await transporter.sendMail({
      from: `"Nodepath Alertas" <${process.env.SMTP_FROM || process.env.SMTP_USER || 'no-reply@nodepath.systems'}>`,
      to: ALERT_RECIPIENT,
      subject,
      text,
      html
    })
  } catch (err) {
    console.error('[LoginAlert] Error enviando aviso de login:', err?.message || err)
  }
}
