import { NextRequest, NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: NextRequest) {
  const { nombre, negocio, telefono, email, mensaje } = await req.json();

  if (!nombre || !negocio || !telefono || !email) {
    return NextResponse.json({ error: "Faltan campos requeridos" }, { status: 400 });
  }

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.GMAIL_USER,
      pass: process.env.GMAIL_PASS,
    },
  });

  const html = `
    <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 24px;">
      <h2 style="color: #E8007D; margin-bottom: 4px;">Nueva solicitud — Hey! Pixer</h2>
      <p style="color: #888; margin-bottom: 24px; font-size: 14px;">Alguien quiere reservar espacio publicitario.</p>
      <table style="width: 100%; border-collapse: collapse;">
        <tr><td style="padding: 8px 0; color: #888; width: 140px; font-size: 14px;">Nombre</td><td style="padding: 8px 0; font-weight: bold;">${nombre}</td></tr>
        <tr><td style="padding: 8px 0; color: #888; font-size: 14px;">Negocio</td><td style="padding: 8px 0; font-weight: bold;">${negocio}</td></tr>
        <tr><td style="padding: 8px 0; color: #888; font-size: 14px;">Teléfono</td><td style="padding: 8px 0;">${telefono}</td></tr>
        <tr><td style="padding: 8px 0; color: #888; font-size: 14px;">Email</td><td style="padding: 8px 0;">${email}</td></tr>
        ${mensaje ? `<tr><td style="padding: 8px 0; color: #888; font-size: 14px; vertical-align: top;">Mensaje</td><td style="padding: 8px 0;">${mensaje}</td></tr>` : ""}
      </table>
      <div style="margin-top: 24px; padding: 16px; background: #fce4f0; border-radius: 8px; font-size: 13px; color: #888;">
        Enviado desde el formulario de heypixer.cl
      </div>
    </div>
  `;

  await transporter.sendMail({
    from: `"Hey! Pixer Web" <${process.env.GMAIL_USER}>`,
    to: "heypixerls@gmail.com",
    replyTo: email,
    subject: `Nueva solicitud de espacio LED — ${negocio}`,
    html,
  });

  return NextResponse.json({ ok: true });
}
