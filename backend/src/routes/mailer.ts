import nodemailer from "nodemailer";

const DAY = 24 * 60 * 60 * 1000;

const URGENCY_INFO: Record<string, { color: string; message: string }> = {
  High: { color: "#dc2626", message: "Needs to be done immediately." },
  Medium: { color: "#ca8a04", message: "Needs to be done soon." },
  Low: { color: "#16a34a", message: "No rush, complete when you can." },
};

function getDeadlineBadge(deadline: string | Date) {
  const timeLeft = new Date(deadline).getTime() - Date.now();
  const days = Math.ceil(timeLeft / DAY);

  if (days <= 1) return { color: "#dc2626", label: days <= 0 ? "today" : "tomorrow" };
  if (days === 2) return { color: "#ca8a04", label: "in 2 days" };
  return { color: "#16a34a", label: `in ${days} days` };
}

export async function sendTaskEmail(
  task: any,
  heading: string,
  options?: { color?: string; subtitle?: string }
) {
  const mailer = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "in-v3.mailjet.com",
    port: Number(process.env.SMTP_PORT) || 587,
    secure: false,
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
  });

  const due = new Date(task.deadline).toLocaleString("en-US", {
    timeZone: process.env.APP_TIMEZONE || "Asia/Manila",
  });

  const description = task.description?.trim() || "No description";
  const priority = task.priority || "Medium";
  const urgency = URGENCY_INFO[priority] || URGENCY_INFO.Medium;

  const badge = getDeadlineBadge(task.deadline);
  const titleColor = options?.color || badge.color;
  const label = options?.subtitle || `(${badge.label})`;

  const cc = Array.isArray(task.cc)
    ? task.cc.filter(Boolean)
    : typeof task.cc === "string"
      ? task.cc.split(",").map((s: string) => s.trim()).filter(Boolean)
      : [];

  const titleText = heading.startsWith("Reminder")
    ? heading
    : `${heading}: ${task.text}`;

  await mailer.sendMail({
    from: process.env.SMTP_FROM,
    to: task.email,
    cc: cc.length > 0 ? cc : undefined,
    subject: titleText,
    text: `${titleText} (${badge.label})\n\nUrgency: ${priority}: ${urgency.message}\nDescription: ${description}\nDeadline: ${due}`,
    html: `
      <div style="font-family: Arial, sans-serif; line-height: 1.5; color: #111827;">
        <h2 style="font-size: 20px; margin: 0 0 12px 0; color: ${titleColor};">
          ${titleText} <span style="font-size: 14px; font-weight: normal;">${label}</span>
        </h2>
        <p style="font-size: 16px; margin: 0 0 12px 0;">
          <strong>Urgency:</strong>
          <span style="color: ${urgency.color}; font-weight: bold;">
            ${priority}: ${urgency.message}
          </span>
        </p>
        <p style="font-size: 18px; margin: 0 0 16px 0;">
          <strong>Description:</strong> ${description}
        </p>
        <p style="font-size: 16px; color: #dc2626; margin: 0;">
          <strong>Deadline:</strong> ${due}
        </p>
      </div>
    `,
    attachments: task.file ? [{ filename: task.file.name, path: task.file.path }] : [],
  });
}