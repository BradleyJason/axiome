import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { supabase } from "@/lib/supabase";

const resend = new Resend(process.env.RESEND_API_KEY);

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function buildEmailHtml(data: {
  prenom: string;
  nom: string;
  email: string;
  activite: string;
  besoin: string;
  offre: string;
  budget: string;
  date: string;
}): string {
  const rows = [
    ["Prénom", data.prenom],
    ["Nom", data.nom || "-"],
    ["Email", data.email],
    ["Activité", data.activite || "-"],
    ["Offre souhaitée", data.offre || "-"],
    ["Budget envisagé", data.budget || "-"],
    ["Date", data.date],
  ];

  const tableRows = rows
    .map(
      ([label, value]) => `
      <tr>
        <td style="padding:10px 16px;font-weight:600;color:#374151;background:#f9fafb;border:1px solid #e5e7eb;width:160px;">${label}</td>
        <td style="padding:10px 16px;color:#111827;border:1px solid #e5e7eb;">${value}</td>
      </tr>`
    )
    .join("");

  return `
    <!DOCTYPE html>
    <html lang="fr">
    <head><meta charset="UTF-8" /></head>
    <body style="margin:0;padding:0;font-family:Arial,sans-serif;background:#f3f4f6;">
      <div style="max-width:600px;margin:40px auto;background:#ffffff;border-radius:8px;overflow:hidden;border:1px solid #e5e7eb;">
        <div style="background:#4F7FFF;padding:24px 32px;">
          <h1 style="margin:0;color:#ffffff;font-size:20px;font-weight:700;">Axiome Web Studio</h1>
          <p style="margin:4px 0 0;color:rgba(255,255,255,0.8);font-size:14px;">Nouvelle demande de contact</p>
        </div>
        <div style="padding:32px;">
          <table style="width:100%;border-collapse:collapse;">
            ${tableRows}
          </table>
          <div style="margin-top:24px;padding:16px;background:#f9fafb;border-radius:6px;border:1px solid #e5e7eb;">
            <p style="margin:0 0 8px;font-weight:600;color:#374151;font-size:13px;">Besoin exprimé :</p>
            <p style="margin:0;color:#111827;font-size:14px;line-height:1.6;">${data.besoin}</p>
          </div>
        </div>
        <div style="padding:16px 32px;background:#f9fafb;border-top:1px solid #e5e7eb;">
          <p style="margin:0;font-size:12px;color:#9ca3af;">Ce message a été envoyé automatiquement depuis axiome-studio.fr</p>
        </div>
      </div>
    </body>
    </html>
  `;
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { prenom, nom, email, activite, besoin, offre, budget } = body as Record<string, string>;

  if (!prenom?.trim()) {
    return NextResponse.json({ error: "Le prénom est requis." }, { status: 400 });
  }
  if (!email?.trim() || !EMAIL_REGEX.test(email)) {
    return NextResponse.json({ error: "L'email est invalide." }, { status: 400 });
  }
  if (!besoin?.trim()) {
    return NextResponse.json({ error: "Le besoin est requis." }, { status: 400 });
  }

  const date = new Date().toLocaleString("fr-FR", { timeZone: "Europe/Paris" });

  const { error: dbError } = await supabase.from("leads").insert([
    { prenom, nom, email, activite, besoin, offre, budget, statut: "nouveau" },
  ]);

  if (dbError) {
    console.error("[Supabase] Insert error:", dbError);
  }

  const { error: emailError } = await resend.emails.send({
    from: "Formulaire Axiome <contact@axiome-studio.fr>",
    to: process.env.CONTACT_EMAIL!,
    subject: `Nouvelle demande - ${prenom} ${nom} (${offre || "offre non précisée"})`,
    html: buildEmailHtml({ prenom, nom, email, activite, besoin, offre, budget, date }),
  });

  if (emailError) {
    console.error("[Resend] Email error:", emailError);
  }

  return NextResponse.json({ success: true });
}
