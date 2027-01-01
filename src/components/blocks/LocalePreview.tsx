"use client";
import { useState } from "react";
import { Globe2 } from "lucide-react";
import { Switch } from "@/registry/ui/switch";
const locales = [
  ["en-US", "English (US)"],
  ["de-DE", "Deutsch"],
  ["ja-JP", "日本語"],
  ["ar-EG", "العربية"],
];
const stamp = new Date("2027-01-19T15:40:00Z");
export function LocalePreview() {
  const [locale, setLocale] = useState("en-US");
  const [hour12, setHour12] = useState(false);
  const [zone, setZone] = useState("UTC");
  const examples = [
    ["Date", new Intl.DateTimeFormat(locale, { dateStyle: "long", timeZone: zone }).format(stamp)],
    [
      "Time",
      new Intl.DateTimeFormat(locale, { timeStyle: "short", hour12, timeZone: zone }).format(stamp),
    ],
    ["Number", new Intl.NumberFormat(locale).format(12345.67)],
    [
      "Amount",
      new Intl.NumberFormat(locale, { style: "currency", currency: "USD" }).format(12345.67),
    ],
  ];
  return (
    <section className="@container rounded-2xl border border-hairline bg-surface-1 text-sm text-foreground [overflow-wrap:anywhere]">
      <div className="p-5 @lg:p-8 grid gap-6 @2xl:grid-cols-2">
        <div className="grid gap-5">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[.15em] text-neon-cyan">
              Preferences · Demo
            </p>
            <h2 className="text-2xl font-semibold tracking-tight">Regional formats</h2>
          </div>
          <label className="grid gap-2">
            Locale
            <select
              className="h-10 rounded-lg border border-hairline bg-surface-0 px-3 text-sm text-foreground focus-visible:outline-ring [color-scheme:dark]"
              value={locale}
              onChange={(e) => setLocale(e.target.value)}
            >
              {locales.map(([key, name]) => (
                <option key={key} value={key}>
                  {name}
                </option>
              ))}
            </select>
          </label>
          <label className="grid gap-2">
            Time zone
            <select
              className="h-10 rounded-lg border border-hairline bg-surface-0 px-3 text-sm text-foreground focus-visible:outline-ring [color-scheme:dark]"
              value={zone}
              onChange={(e) => setZone(e.target.value)}
            >
              {["UTC", "America/Chicago", "Europe/Berlin", "Asia/Tokyo"].map((z) => (
                <option key={z}>{z}</option>
              ))}
            </select>
          </label>
          <label className="flex flex-wrap items-center justify-between gap-3">
            12-hour clock
            <Switch checked={hour12} onCheckedChange={setHour12} />
          </label>
        </div>
        <div className="rounded-xl border border-hairline bg-surface-0 p-4">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <Globe2 className="text-neon-cyan" />
            <span className="rounded-full border border-hairline bg-surface-2 px-3 py-1 font-mono text-xs">
              {locale}
            </span>
          </div>
          <dl aria-live="polite" className="divide-y divide-hairline">
            {examples.map(([label, value]) => (
              <div key={label} className="flex flex-wrap items-center justify-between gap-3 py-3">
                <dt className="text-xs text-muted-foreground">{label}</dt>
                <dd lang={locale} dir={locale === "ar-EG" ? "rtl" : "ltr"}>
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
