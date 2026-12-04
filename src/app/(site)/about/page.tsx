import Link from "next/link";
import { brand } from "../safety/theme";
import SafetyNav from "../safety/components/SafetyNav";
import SafetyFooter from "../safety/components/SafetyFooter";
import { getSiteContent } from "@/lib/siteContent";
import { company } from "@/lib/company";
import { pageMetadata } from "@/lib/seo";
import TrackedLink from "../safety/components/TrackedLink";

export const metadata = pageMetadata({
  title: `About ${brand.name} | Safety-first dating app by ${company.legalName}`,
  description: `${brand.name} is a dating app built around safety: photo verification, easy reporting and blocking, and tools that keep you in control. Operated by ${company.legalName}.`,
  path: "/about",
});

export const revalidate = 30;

export default async function AboutPage() {
  const content = await getSiteContent();
  const comp = content.company;

  const details: { label: string; value: React.ReactNode }[] = [
    { label: "Legal name", value: comp.legalName },
    { label: "CIN", value: comp.cin },
    ...(comp.gstin ? [{ label: "GSTIN", value: comp.gstin }] : []),
    { label: "Registered office", value: comp.registeredOffice },
    {
      label: "Support email",
      value: (
        <TrackedLink
          href={`mailto:${comp.supportEmail}`}
          analytics={{ name: "contact_click", params: { method: "email", placement: "about_page" } }}
          className="font-semibold text-v-pink hover:underline"
        >
          {comp.supportEmail}
        </TrackedLink>
      ),
    },
    {
      label: "Support phone",
      value: (
        <TrackedLink
          href={`tel:${comp.supportPhone.replace(/[^+\d]/g, "")}`}
          analytics={{ name: "contact_click", params: { method: "phone", placement: "about_page" } }}
          className="font-semibold text-v-pink hover:underline"
        >
          {comp.supportPhone}
        </TrackedLink>
      ),
    },
  ];

  return (
    <div className="bg-v-bg text-v-ink">
      <SafetyNav />
      <main className="px-4 py-8 sm:px-6 sm:py-14">
        <article className="mx-auto max-w-3xl rounded-card bg-v-card p-5 shadow-card sm:p-10">
          <h1 className="font-serif text-[32px] font-medium leading-tight text-v-ink sm:text-5xl">
            About {brand.name}
          </h1>
          <p className="mt-4 text-lg font-semibold leading-relaxed text-v-ink">
            {brand.name} is a product of {comp.legalName}.
          </p>
          <p className="mt-3 leading-relaxed text-v-muted">
            {brand.name} is a dating app built around safety: photo verification, easy reporting and blocking, and tools that keep you in control of who you talk to. Read more in our{" "}
            <Link
              href="/"
              className="font-semibold text-v-pink hover:underline"
            >
              Safety Centre
            </Link>
            .
          </p>

          <h2 className="mt-10 font-serif text-xl font-bold">Company details</h2>
          <dl className="mt-4 divide-y divide-v-line rounded-2xl bg-v-soft px-5">
            {details.map((d) => (
              <div
                key={d.label}
                className="grid gap-1 py-3 sm:grid-cols-[11rem_1fr]"
              >
                <dt className="text-sm font-semibold text-v-muted">
                  {d.label}
                </dt>
                <dd className="break-words text-v-ink">{d.value}</dd>
              </div>
            ))}
          </dl>
        </article>
      </main>
      <SafetyFooter company={comp} storeLinks={content.hero} />
    </div>
  );
}
