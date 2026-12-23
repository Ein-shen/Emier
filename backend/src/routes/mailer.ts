import nodemailer from "nodemailer";

export async function sendTaskEmail(task: any, heading: string) {
  const mailer = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "in-v3.mailjet.com",
    port: Number(process.env.SMTP_PORT) || 587,
    secure: false,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });

  const due = new Date(task.deadline).toLocaleString("en-US", {
    timeZone: process.env.APP_TIMEZONE || "Asia/Manila",
  });

  const cc = Array.isArray(task.cc)
    ? task.cc.filter(Boolean)
    : typeof task.cc === "string"
      ? task.cc.split(",").map((s: string) => s.trim()).filter(Boolean)
      : [];

  await mailer.sendMail({
    from: process.env.SMTP_FROM,
    to: task.email,
    cc: cc.length > 0 ? cc : undefined,
    subject: `${heading}: ${task.text}`,
    text: `Task: ${task.text}\nDeadline: ${due}`,
    attachments: task.file ? [{ filename: task.file.name, path: task.file.path }] : [],
  });
}