
import {
  UserRound,
  Mail,
  HelpCircle,
  MessageCircle,
  ExternalLink,
  CircleHelp,
} from "lucide-react";

export const Support = () => {
  return (
    <div className="space-y-6 theme-text">

      {/* Heading */}
      <div>
        <h1 className="text-xl font-bold">Support Center</h1>
        <p className="text-sm theme-muted mt-1">
          Need help? We're here to assist you.
        </p>
      </div>

      {/* Welcome banner */}
      <div className="theme-gradient rounded-xl p-6 text-white">
        <div className="flex items-center gap-3 mb-3">
          <div className="bg-white/20 p-3 rounded-xl">
            <MessageCircle size={26} />
          </div>
          <div>
            <h2 className="font-bold text-lg">How can we help?</h2>
            <p className="text-sm text-white/80">
              Get assistance with your Emier experience.
            </p>
          </div>
        </div>

        <p className="text-sm text-white/80 mt-4">
          Have questions, encountered a problem, or need help managing
          your tasks? Contact our support team.
        </p>
      </div>

      {/* Contact */}
      <section className="space-y-3">
        <h2 className="font-semibold">Contact us</h2>

        <div className="theme-card rounded-xl border theme-border p-5 space-y-4">

          {/* Developer */}
          <div className="flex items-center gap-3">
            <div className="theme-active p-3 rounded-lg">
              <UserRound size={20} />
            </div>

            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold">Developer</p>
              <a
                href="mailto:shensarsa;le25@gmail.com"
                className="text-sm text-violet-600 hover:text-violet-800 hover:underline break-all"
              >
                shensarsa;le25@gmail.com
              </a>
            </div>

            <a
              href="mailto:shensarsa;le25@gmail.com"
              className="theme-muted hover:text-violet-600"
              aria-label="Email developer"
            >
              <ExternalLink size={18} />
            </a>
          </div>

          <div className="border-t theme-border" />

          {/* Support email */}
          <div className="flex items-center gap-3">
            <div className="theme-active p-3 rounded-lg">
              <Mail size={20} />
            </div>

            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold">Emier Support</p>
              <a
                href="mailto:emiersupport@gmail.com"
                className="text-sm text-violet-600 hover:text-violet-800 hover:underline break-all"
              >
                emiersupport@gmail.com
              </a>
            </div>

            <a
              href="mailto:emiersupport@gmail.com"
              className="theme-muted hover:text-violet-600"
              aria-label="Email support"
            >
              <ExternalLink size={18} />
            </a>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="space-y-3">
        <h2 className="font-semibold">Frequently asked questions</h2>

        <div className="theme-card rounded-xl border theme-border divide-y divide-slate-100">

          <details className="p-4 group">
            <summary className="flex items-center justify-between cursor-pointer list-none">
              <span className="text-sm font-medium">
                How do I create a new task?
              </span>
              <CircleHelp size={18} className="text-violet-600" />
            </summary>
            <p className="text-sm theme-muted mt-3">
              Navigate to the Task section and select the New Task button.
              Fill in the required details and save your task.
            </p>
          </details>

          <details className="p-4 group">
            <summary className="flex items-center justify-between cursor-pointer list-none">
              <span className="text-sm font-medium">
                How can I track my deadlines?
              </span>
              <CircleHelp size={18} className="text-violet-600" />
            </summary>
            <p className="text-sm theme-muted mt-3">
              Visit your Task section to view today's, upcoming, and overdue tasks.
            </p>
          </details>

          <details className="p-4 group">
            <summary className="flex items-center justify-between cursor-pointer list-none">
              <span className="text-sm font-medium">
                How do I report a technical problem?
              </span>
              <CircleHelp size={18} className="text-violet-600" />
            </summary>
            <p className="text-sm theme-muted mt-3">
              Send an email to emiersupport@gmail.com and describe the problem.
            </p>
          </details>

          <details className="p-4 group">
            <summary className="flex items-center justify-between cursor-pointer list-none">
              <span className="text-sm font-medium">
                Can I receive task reminders?
              </span>
              <CircleHelp size={18} className="text-violet-600" />
            </summary>
            <p className="text-sm theme-muted mt-3">
              Emier supports email reminders for task deadlines.
            </p>
          </details>

        </div>
      </section>

      {/* Contact support card */}
      <div className="theme-card border theme-border rounded-xl p-5 text-center">
        <div className="mx-auto w-fit theme-active p-3 rounded-full mb-3">
          <HelpCircle size={24} />
        </div>

        <h3 className="font-semibold">
          Still need assistance?
        </h3>

        <p className="text-sm theme-muted mt-1 mb-4">
          Our support team is ready to help you.
        </p>

        <a
          href="mailto:emiersupport@gmail.com"
          className="inline-flex items-center gap-2 theme-primary px-5 py-2.5 rounded-lg text-sm font-medium transition"
        >
          <Mail size={16} />
          Contact Support
        </a>
      </div>

      <p className="text-center text-xs theme-muted">
        Emier Support Center
      </p>
    </div>
  );
};
