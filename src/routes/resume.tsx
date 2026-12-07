import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ArrowLeft, Download, Github, Linkedin, Mail, Phone, Printer } from "lucide-react";
import { PROFILE, RESUME_SUMMARY, EXPERIENCE, SKILL_GROUPS, PROJECTS } from "@/config/profile";
import { RESUME_URL, RESUME_DOWNLOAD_NAME, RESUME_UPDATED } from "@/config/resume";
import {
  getResumeDownloadCount,
  subscribeResumeDownloads,
  trackResumeDownload,
} from "@/lib/resume-analytics";

export const Route = createFileRoute("/resume")({
  head: () => ({
    meta: [
      { title: "Resume — Kiran Atyam, Google Cloud (GCP) Engineer" },
      {
        name: "description",
        content:
          "ATS-friendly, print-ready resume for Kiran Atyam: 3.5+ years on Google Cloud — GKE, Cloud Run, Cloud SQL, BigQuery, Terraform, Cloud Build — plus Java, Spring Boot and React.js.",
      },
      { property: "og:title", content: "Resume — Kiran Atyam" },
      {
        property: "og:description",
        content:
          "Print-friendly, ATS-optimized resume for Kiran Atyam — Google Cloud (GCP) Engineer & Full Stack Developer.",
      },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: ResumePage,
});

function ResumePage() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    setCount(getResumeDownloadCount());
    return subscribeResumeDownloads(setCount);
  }, []);

  return (
    <main className="min-h-screen bg-secondary/40 py-8 print:bg-white print:py-0">
      <div className="mx-auto max-w-3xl px-4 print:max-w-none print:px-0">
        <div className="mb-6 flex flex-wrap items-center gap-2 print:hidden">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2 text-sm font-medium transition-colors hover:border-foreground/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to portfolio
          </Link>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2 text-sm font-medium transition-colors hover:border-foreground/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            Print this resume
          </button>
          <a
            href={RESUME_URL}
            download={RESUME_DOWNLOAD_NAME}
            onClick={() => trackResumeDownload("resume-page")}
            aria-label="Download Kiran Atyam's resume as a PDF file"
            className="inline-flex items-center gap-2 rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background transition-colors hover:bg-foreground/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Download PDF
          </a>
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            updated {RESUME_UPDATED}
            {count > 0 ? ` · ${count} download${count === 1 ? "" : "s"} from this device` : ""}
          </span>
        </div>

        <article className="rounded-xl border border-border bg-white p-8 text-[13px] leading-relaxed text-foreground shadow-sm print:rounded-none print:border-0 print:p-0 print:shadow-none">
          <header>
            <h1 className="font-display text-3xl font-semibold tracking-tight">{PROFILE.name}</h1>
            <p className="mt-1 text-sm font-medium text-muted-foreground">{PROFILE.role}</p>
            <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[12px] text-muted-foreground">
              <li>
                <a
                  className="inline-flex items-center gap-1.5 hover:text-foreground"
                  href={`mailto:${PROFILE.email}`}
                >
                  <Mail className="h-3.5 w-3.5 print:hidden" aria-hidden="true" />
                  {PROFILE.email}
                </a>
              </li>
              <li>
                <a
                  className="inline-flex items-center gap-1.5 hover:text-foreground"
                  href={PROFILE.phoneHref}
                >
                  <Phone className="h-3.5 w-3.5 print:hidden" aria-hidden="true" />
                  {PROFILE.phone}
                </a>
              </li>
              <li>
                <a
                  className="inline-flex items-center gap-1.5 hover:text-foreground"
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github className="h-3.5 w-3.5 print:hidden" aria-hidden="true" />
                  {PROFILE.githubLabel}
                </a>
              </li>
              <li>
                <a
                  className="inline-flex items-center gap-1.5 hover:text-foreground"
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Linkedin className="h-3.5 w-3.5 print:hidden" aria-hidden="true" />
                  {PROFILE.linkedinLabel}
                </a>
              </li>
            </ul>
          </header>

          <Section title="Professional Summary">
            <p>{RESUME_SUMMARY}</p>
          </Section>

          <Section title="Technical Skills">
            <dl className="grid gap-1.5">
              {SKILL_GROUPS.map((g) => (
                <div key={g.label} className="grid grid-cols-[130px_1fr] gap-2">
                  <dt className="font-semibold">{g.label}</dt>
                  <dd>{g.items.join(", ")}</dd>
                </div>
              ))}
            </dl>
          </Section>

          <Section title="Professional Experience">
            {EXPERIENCE.map((job) => (
              <div key={job.company} className="mb-4 last:mb-0">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-semibold">
                    {job.title} — {job.company}
                  </h3>
                  <span className="text-[12px] text-muted-foreground">
                    {job.period} · {job.location}
                  </span>
                </div>
                <ul className="mt-2 list-disc space-y-1 pl-5">
                  {job.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              </div>
            ))}
          </Section>

          <Section title="Key Projects">
            <ul className="space-y-2">
              {PROJECTS.map((p) => (
                <li key={p.name}>
                  <span className="font-semibold">{p.name}</span> — {p.detail}
                </li>
              ))}
            </ul>
          </Section>

          <Section title="Education">
            <p>Bachelor&apos;s degree in Engineering — India</p>
          </Section>
        </article>
      </div>
    </main>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-6 break-inside-avoid">
      <h2 className="mb-2 border-b border-border pb-1 font-display text-[13px] font-semibold uppercase tracking-[0.18em]">
        {title}
      </h2>
      {children}
    </section>
  );
}
