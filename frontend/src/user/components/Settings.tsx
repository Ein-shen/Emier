
import { useState } from "react";
import {
  UserRound,
  Bell,
  Palette,
  ShieldCheck,
  ChevronRight,
} from "lucide-react";

export const Settings = () => {
  const [notifications, setNotifications] = useState(true);
  const [emailReminders, setEmailReminders] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className="space-y-6 theme-text">

      {/* Heading */}
      <div>
        <h1 className="text-xl font-bold">Settings</h1>
        <p className="text-sm theme-muted mt-1">
          Manage your account and application preferences.
        </p>
      </div>

      {/* Account */}
      <section className="theme-card rounded-xl border theme-border p-5 space-y-4">
        <div className="flex items-center gap-3">
          <div className="theme-active p-2 rounded-lg">
            <UserRound size={20} />
          </div>
          <div>
            <h2 className="font-semibold">Account</h2>
            <p className="text-xs theme-muted">
              Manage your account information
            </p>
          </div>
        </div>

        <button className="w-full flex items-center justify-between py-3 border-t theme-border text-left theme-hover rounded-md px-2">
          <div>
            <p className="text-sm font-medium">Profile information</p>
            <p className="text-xs theme-muted mt-1">
              View and update your personal details
            </p>
          </div>
          <ChevronRight size={18} />
        </button>

        <button className="w-full flex items-center justify-between py-3 border-t theme-border text-left theme-hover rounded-md px-2">
          <div>
            <p className="text-sm font-medium">Password and security</p>
            <p className="text-xs theme-muted mt-1">
              Manage your account security
            </p>
          </div>
          <ChevronRight size={18} />
        </button>
      </section>

      {/* Notifications */}
      <section className="theme-card rounded-xl border theme-border p-5 space-y-4">
        <div className="flex items-center gap-3">
          <div className="theme-active p-2 rounded-lg">
            <Bell size={20} />
          </div>
          <div>
            <h2 className="font-semibold">Notifications</h2>
            <p className="text-xs theme-muted">
              Control how Emier notifies you
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between py-3 border-t theme-border">
          <div>
            <p className="text-sm font-medium">Push notifications</p>
            <p className="text-xs theme-muted mt-1">
              Receive task and activity notifications
            </p>
          </div>
          <input
            type="checkbox"
            checked={notifications}
            onChange={(e) => setNotifications(e.target.checked)}
            className="w-5 h-5 accent-violet-600 cursor-pointer"
          />
        </div>

        <div className="flex items-center justify-between py-3 border-t theme-border">
          <div>
            <p className="text-sm font-medium">Email reminders</p>
            <p className="text-xs theme-muted mt-1">
              Receive reminders about upcoming deadlines
            </p>
          </div>
          <input
            type="checkbox"
            checked={emailReminders}
            onChange={(e) => setEmailReminders(e.target.checked)}
            className="w-5 h-5 accent-violet-600 cursor-pointer"
          />
        </div>
      </section>

      {/* Appearance */}
      <section className="theme-card rounded-xl border theme-border p-5 space-y-4">
        <div className="flex items-center gap-3">
          <div className="theme-active p-2 rounded-lg">
            <Palette size={20} />
          </div>
          <div>
            <h2 className="font-semibold">Appearance</h2>
            <p className="text-xs theme-muted">
              Customize how Emier looks
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between py-3 border-t theme-border">
          <div>
            <p className="text-sm font-medium">Dark mode</p>
            <p className="text-xs theme-muted mt-1">
              Use a darker application appearance
            </p>
          </div>
          <input
            type="checkbox"
            checked={darkMode}
            onChange={(e) => setDarkMode(e.target.checked)}
            className="w-5 h-5 accent-violet-600 cursor-pointer"
          />
        </div>
      </section>

      {/* Privacy and security */}
      <section className="theme-card rounded-xl border theme-border p-5">
        <div className="flex items-center gap-3">
          <div className="theme-active p-2 rounded-lg">
            <ShieldCheck size={20} />
          </div>
          <div>
            <h2 className="font-semibold">Privacy and security</h2>
            <p className="text-xs theme-muted">
              Keep your account and information secure
            </p>
          </div>
        </div>

        <div className="mt-4 border-t theme-border pt-4">
          <p className="text-sm font-medium">Account protection</p>
          <p className="text-xs theme-muted mt-1">
            Your account authentication is managed through Firebase.
          </p>
        </div>
      </section>

      <p className="text-center text-xs theme-muted">
        Emier Settings
      </p>
    </div>
  );
};
