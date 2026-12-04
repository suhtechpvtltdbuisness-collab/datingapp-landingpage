import type { Metadata } from "next";
import AdminPage from "../../_components/AdminPage";
import SubmitButton from "../../_components/SubmitButton";
import { saveCallSettings } from "../../actions";
import { api } from "@/lib/admin/api";
import { requireAdmin } from "@/lib/admin/session";

export const metadata: Metadata = { title: "Calls" };
export const dynamic = "force-dynamic";

interface CallSettings {
  enabled: boolean;
  voiceEnabled: boolean;
  videoEnabled: boolean;
  appId: string;
  serverSecretHint: string;
  appSignHint: string;
  callbackSecretHint: string;
}

const inputClass =
  "w-full rounded-[14px] border border-black/10 bg-white px-3.5 py-2.5 text-[13px] text-admin-ink outline-none transition focus:border-admin-brand focus:ring-2 focus:ring-pink-500/15";
const labelClass =
  "block text-[11px] font-semibold uppercase tracking-wider text-admin-ink-2 mb-1";

export default async function CallsPage() {
  const admin = await requireAdmin();
  const { data } = await api<CallSettings>("/call-settings");

  const switches = [
    ["enabled", "Calls turned on", data.enabled],
    ["voiceEnabled", "Voice calls", data.voiceEnabled],
    ["videoEnabled", "Video calls", data.videoEnabled],
  ] as const;

  const secrets = [
    ["serverSecret", "ServerSecret (required)", data.serverSecretHint],
    ["appSign", "AppSign (optional, stored only)", data.appSignHint],
    ["callbackSecret", "CallbackSecret (optional, stored only)", data.callbackSecretHint],
  ] as const;

  return (
    <AdminPage admin={admin} heading="Calls" subheading="ZEGOCLOUD voice & video calling">
      <form
        action={saveCallSettings}
        className="mb-6 max-w-[640px] space-y-4 rounded-[24px] border border-white/70 bg-white/85 p-5 shadow-xs backdrop-blur-xl sm:p-6"
      >
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          {switches.map(([name, label, checked]) => (
            <label key={name} className="flex items-center gap-2 text-[13px] font-semibold text-admin-ink">
              <input type="checkbox" name={name} defaultChecked={checked} className="h-4 w-4 accent-[#FF3D77]" />
              {label}
            </label>
          ))}
        </div>

        <div>
          <label htmlFor="appId" className={labelClass}>AppID (required)</label>
          <input id="appId" name="appId" inputMode="numeric" defaultValue={data.appId} className={inputClass} />
        </div>

        {secrets.map(([name, label, hint]) => (
          <div key={name}>
            <label htmlFor={name} className={labelClass}>{label}</label>
            <input
              id={name}
              name={name}
              type="password"
              autoComplete="new-password"
              placeholder={hint ? `Saved ${hint} — leave blank to keep` : "Not set"}
              className={inputClass}
            />
          </div>
        ))}

        <p className="text-[12px] text-admin-ink-3">
          Copy these from the ZEGOCLOUD console using its copy buttons. Secrets are stored encrypted and are never
          sent to the app.
        </p>

        <SubmitButton
          idleText="Save"
          loadingText="Saving..."
          className="cursor-pointer rounded-full bg-gradient-to-r from-[#FF3D77] to-[#FF6FA5] px-6 py-2.5 text-[13px] font-bold text-white shadow-md"
        />
      </form>
    </AdminPage>
  );
}
