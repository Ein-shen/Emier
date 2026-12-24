import cron from "node-cron";
import { pool } from "../../db";
import { sendTaskEmail } from "./mailer";

const DAY = 24 * 60 * 60 * 1000;

export function startReminders() {
  cron.schedule("* * * * *", async () => {
    try {
      const { rows } = await pool.query(
        "SELECT * FROM todos WHERE done = false AND deadline > now()"
      );

      for (const task of rows) {
        const timeLeft = task.deadline.getTime() - Date.now();
        const subject = `Reminder: ${task.text}`;

        if (timeLeft <= DAY && !task.reminded24h) {
          console.log(`Sending RED (tomorrow) reminder for task #${task.id}: ${task.text}`);
          await sendTaskEmail(task, subject, {
            color: "#dc2626",
            subtitle: `${task.text} is about to reach its deadline (tomorrow).`,
          });
          await pool.query(
            "UPDATE todos SET reminded24h = true, reminded2d = true, reminded3d = true WHERE id = $1",
            [task.id]
          );
        } else if (timeLeft <= 2 * DAY && !task.reminded2d) {
          console.log(`Sending YELLOW (2 days) reminder for task #${task.id}: ${task.text}`);
          await sendTaskEmail(task, subject, {
            color: "#ca8a04",
            subtitle: `${task.text} is about to reach its deadline (in 2 days).`,
          });
          await pool.query(
            "UPDATE todos SET reminded2d = true, reminded3d = true WHERE id = $1",
            [task.id]
          );
        } else if (timeLeft <= 3 * DAY && !task.reminded3d) {
          console.log(`Sending GREEN (3 days) reminder for task #${task.id}: ${task.text}`);
          await sendTaskEmail(task, subject, {
            color: "#16a34a",
            subtitle: `${task.text} is about to reach its deadline (in 3 days).`,
          });
          await pool.query(
            "UPDATE todos SET reminded3d = true WHERE id = $1",
            [task.id]
          );
        }
      }
    } catch (err) {
      console.error(err);
    }
  });
}