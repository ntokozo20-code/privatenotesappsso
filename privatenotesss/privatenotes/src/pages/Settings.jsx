import { useEffect, useState } from "react";
import {
  User,
  Bell,
  Palette,
  Shield,
  Save,
} from "lucide-react";

function getSavedSettings() {
  try {
    return JSON.parse(localStorage.getItem("jottedSettings")) || {};
  } catch {
    return {};
  }
}

function Settings() {
  const [savedSettings] = useState(getSavedSettings);

  const [name, setName] = useState(
    savedSettings.name || "Ntokozo Khumalo"
  );

  const [email, setEmail] = useState(
    savedSettings.email || "ntokozo@example.com"
  );

  const [theme, setTheme] = useState(
    savedSettings.theme || "Light"
  );

  const [notifications, setNotifications] = useState(
    savedSettings.notifications ?? true
  );

  const [saveMessage, setSaveMessage] = useState("");

  // Apply the selected theme
  useEffect(() => {
    const root = document.documentElement;

    const applyTheme = () => {
      const isDark =
        theme === "Dark" ||
        (theme === "System" &&
          window.matchMedia("(prefers-color-scheme: dark)").matches);

      root.classList.toggle("dark", isDark);
    };

    applyTheme();

    const mediaQuery = window.matchMedia(
      "(prefers-color-scheme: dark)"
    );

    if (theme === "System") {
      mediaQuery.addEventListener("change", applyTheme);
    }

    return () => {
      mediaQuery.removeEventListener("change", applyTheme);
    };
  }, [theme]);

  const handleSave = () => {
    const settings = {
      name,
      email,
      theme,
      notifications,
    };

    localStorage.setItem(
      "jottedSettings",
      JSON.stringify(settings)
    );

    setSaveMessage("Settings saved successfully!");

    setTimeout(() => {
      setSaveMessage("");
    }, 3000);
  };

  return (
    <div className="w-full max-w-4xl space-y-6 sm:space-y-8">
      {/* Page heading */}
      <div>
        <h2 className="text-2xl font-bold text-slate-900">
          Settings
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Manage your profile and application preferences.
        </p>
      </div>

      {/* Profile settings */}
      <section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
            <User size={20} />
          </div>
          <div>
            <h3 className="font-semibold text-slate-900">
              Profile Information
            </h3>
            <p className="text-sm text-slate-500">
              Update your personal details.
            </p>
          </div>
        </div>

        <div className="space-y-5">
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Full Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(event) => setName(event.target.value)}
              className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-slate-700">
              Email Address
            </label>
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            />
          </div>
        </div>
      </section>

      {/* Appearance settings */}
      <section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-purple-50 text-purple-600">
            <Palette size={20} />
          </div>
          <div>
            <h3 className="font-semibold text-slate-900">
              Appearance
            </h3>
            <p className="text-sm text-slate-500">
              Choose how Jotted looks.
            </p>
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm font-medium text-slate-700">
            Theme
          </label>
          <select
            value={theme}
            onChange={(event) => setTheme(event.target.value)}
            className="w-full rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-blue-500"
          >
            <option value="Light">Light</option>
            <option value="Dark">Dark</option>
            <option value="System">System Default</option>
          </select>
        </div>
      </section>

      {/* Notification settings */}
      <section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6">
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-50 text-amber-600">
            <Bell size={20} />
          </div>
          <div>
            <h3 className="font-semibold text-slate-900">
              Notifications
            </h3>
            <p className="text-sm text-slate-500">
              Manage your notification preferences.
            </p>
          </div>
        </div>

        <label className="flex cursor-pointer items-center justify-between gap-4">
          <div>
            <p className="text-sm font-medium text-slate-700">
              Enable notifications
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Receive updates about your notes.
            </p>
          </div>

          <input
            type="checkbox"
            checked={notifications}
            onChange={(event) =>
              setNotifications(event.target.checked)
            }
            className="h-5 w-5 accent-blue-600"
          />
        </label>
      </section>

      {/* Account information */}
      <section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-green-50 text-green-600">
            <Shield size={20} />
          </div>
          <div>
            <h3 className="font-semibold text-slate-900">
              Account Security
            </h3>
            <p className="text-sm text-slate-500">
              Your notes will be protected by your account.
            </p>
          </div>
        </div>
      </section>

      {/* Save button */}
      <div className="flex flex-col items-end gap-3">
        {saveMessage && (
          <p className="text-sm font-medium text-green-600">
            {saveMessage}
          </p>
        )}

        <button
          onClick={handleSave}
          className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
        >
          <Save size={18} />
          Save Changes
        </button>
      </div>
    </div>
  );
}

export default Settings;