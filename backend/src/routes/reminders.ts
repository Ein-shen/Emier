import cron from "node-cron";
import { pool } from "../../db";
import { sendTaskEmail } from "./mailer";

const HOUR = 60 * 60 * 1000;

export function startReminders() {
  cron.schedule("* * * * *", async () => {
    try {
      const { rows } = await pool.query(
        "SELECT * FROM todos WHERE done = false AND deadline > now()"
      );

      for (const task of rows) {
        const timeLeft = task.deadline.getTime() - Date.now();

        if (timeLeft <= HOUR && !task.reminded1h) {
          await sendTaskEmail(task, "Due within 1 hour");
          await pool.query("UPDATE todos SET reminded1h = true, reminded24h = true WHERE id = $1", [task.id]);
        } else if (timeLeft <= 24 * HOUR && !task.reminded24h) {
          await sendTaskEmail(task, "Due within 24 hours");
          await pool.query("UPDATE todos SET reminded24h = true WHERE id = $1", [task.id]);
        }
      }
    } catch (err) {
      console.error(err);
    }
  });
}