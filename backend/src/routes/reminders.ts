
import cron from "node-cron";
import { pool } from "../../db";
import { sendTaskEmail } from "./mailer";

const DAY = 24 * 60 * 60 * 1000;
const HOUR = 60 * 60 * 1000;

export function startReminders() {
  cron.schedule("* * * * *", async () => {
    try {
      const { rows } = await pool.query(
        `SELECT *
         FROM todos
         WHERE done = false
           AND deadline > now()
           AND (
             (deadline <= now() + interval '24 hours' AND reminded24h = false)
             OR
             (deadline <= now() + interval '1 hour' AND reminded1h = false)
           )`
      );

      for (const task of rows) {
        const timeLeft = new Date(task.deadline).getTime() - Date.now();
        const subject = `Reminder: ${task.text}`;

        // Send 1-hour reminder
        if (timeLeft <= HOUR && !task.reminded1h) {
          console.log(`Sending 1-hour reminder for task #${task.id}: ${task.text}`);

          await sendTaskEmail(task, subject, {
            color: "#dc2626",
            subtitle: `${task.text} is due in 1 hour.`,
          });

          await pool.query(
            "UPDATE todos SET reminded1h = true WHERE id = $1",
            [task.id]
          );
        }

        // Send 24-hour reminder
        else if (timeLeft <= DAY && !task.reminded24h) {
          console.log(`Sending 24-hour reminder for task #${task.id}: ${task.text}`);

          await sendTaskEmail(task, subject, {
            color: "#ca8a04",
            subtitle: `${task.text} is due tomorrow.`,
          });

          await pool.query(
            "UPDATE todos SET reminded24h = true WHERE id = $1",
            [task.id]
          );
        }
      }
    } catch (err) {
      console.error("Reminder cron error:", err);
    }
  });
}
