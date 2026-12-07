import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import kiranPortrait from "@/assets/kiran-portrait.asset.json";
import kiranCloud from "@/assets/kiran-cloud.jpg";
import kiranDev from "@/assets/kiran-dev.jpg";
import {
  ArrowRight,
  Download,
  FileText,
  Github,
  Linkedin,
  Mail,
  Phone,
  Printer,
} from "lucide-react";
import { RESUME_URL, RESUME_DOWNLOAD_NAME, RESUME_UPDATED } from "@/config/resume";
import { PROFILE } from "@/config/profile";
import { ResumePreviewDialog } from "@/components/ResumePreviewDialog";
import {
  getResumeDownloadCount,
  subscribeResumeDownloads,
  trackResumeDownload,
} from "@/lib/resume-analytics";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Kiran Atyam — Google Cloud (GCP) Engineer & Full Stack Developer" },
      {
        name: "description",
        content:
          "GCP engineer with 3.5+ years automating Google Cloud platforms — GKE, Cloud Run, Cloud SQL, Terraform IaC and Cloud Build CI/CD — plus React and Spring Boot delivery.",
      },
      { property: "og:title", content: "Kiran Atyam — Google Cloud (GCP) Engineer" },
      {
        property: "og:description",
        content:
          "GKE, Cloud Run, Terraform and CI/CD on Google Cloud for enterprise healthcare platforms at Siemens Healthineers and GSK.",
      },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Portfolio,
});

const cloudSkills = [
  "GKE",
  "Cloud Run",
  "Terraform",
  "Cloud Build",
  "Cloud SQL",
  "BigQuery",
  "Pub/Sub",
  "IAM",
];
const devSkills = ["React.js", "JavaScript", "Java", "Spring Boot", "REST APIs", "SQL"];

const highlights = [
  "Tata Consultancy Services",
  "GCP Infrastructure Automation",
  "GKE & Cloud Run Delivery",
  "Terraform IaC Modules",
  "Cloud Build / GitHub Actions CI/CD",
  "Siemens Healthineers · GSK",
];

function Portfolio() {
  const heroRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [previewOpen, setPreviewOpen] = useState(false);
  const [downloads, setDownloads] = useState(0);

  const mx = useMotionValue(0.5);
  const smoothX = useSpring(mx, { stiffness: 120, damping: 20, mass: 0.5 });

  const leftShift = useTransform(smoothX, [0, 1], [-24, 24]);
  const rightShift = useTransform(smoothX, [0, 1], [24, -24]);
  const dividerPct = useTransform(smoothX, (v) => `${v * 100}%`);
  const cloudOpacity = useTransform(smoothX, [0, 0.5, 1], [1, 0.55, 0.15]);
  const devOpacity = useTransform(smoothX, [0, 0.5, 1], [0.15, 0.55, 1]);
  const cloudClip = useTransform(smoothX, (v) => `inset(0 ${v * 100}% 0 0)`);
  const devClip = useTransform(smoothX, (v) => `inset(0 0 0 ${100 - v * 100}%)`);

  useEffect(() => {
    setDownloads(getResumeDownloadCount());
    return subscribeResumeDownloads(setDownloads);
  }, []);

  useEffect(() => {
    setMounted(true);
    const handle = (e: MouseEvent) => {
      if (!heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width;
      mx.set(Math.min(1, Math.max(0, x)));
    };
    const leave = () => mx.set(0.5);
    window.addEventListener("mousemove", handle);
    window.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("mousemove", handle);
      window.removeEventListener("mouseleave", leave);
    };
  }, [mx]);

  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-background text-foreground">
      <header className="absolute inset-x-0 top-0 z-40 flex items-center justify-between px-6 py-6 md:px-12">
        <div className="flex items-center gap-2">
          <div className="h-2.5 w-2.5 rounded-full bg-[oklch(0.7_0.2_235)] shadow-[0_0_18px_oklch(0.7_0.2_235)]" />
          <span className="font-display text-sm font-semibold tracking-tight">Kiran Atyam</span>
        </div>
        <nav className="hidden items-center gap-8 text-xs font-medium text-muted-foreground md:flex">
          <a href="#work" className="hover:text-foreground transition-colors">
            Work
          </a>
          <a href="#skills" className="hover:text-foreground transition-colors">
            Skills
          </a>
          <a href="#contact" className="hover:text-foreground transition-colors">
            Contact
          </a>
        </nav>
        <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
          v3.5 · 2026
        </span>
      </header>

      <section
        ref={heroRef}
        className="relative flex min-h-screen w-full items-center justify-center"
      >
        <motion.div
          style={{ clipPath: cloudClip }}
          className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[oklch(0.97_0.02_250)] via-[oklch(0.94_0.04_240)] to-[oklch(0.9_0.06_235)] grid-bg"
          aria-hidden
        />
        <motion.div
          style={{ clipPath: devClip }}
          className="pointer-events-none absolute inset-0 bg-gradient-to-bl from-[oklch(0.99_0_0)] via-[oklch(0.97_0.003_250)] to-[oklch(0.94_0.005_250)] dot-bg"
          aria-hidden
        />

        <motion.div
          style={{ left: dividerPct }}
          className="pointer-events-none absolute top-0 z-20 h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-[oklch(0.55_0.18_250/0.45)] to-transparent"
          aria-hidden
        >
          <div className="absolute top-1/2 left-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[oklch(0.7_0.2_235/0.12)] blur-2xl" />
        </motion.div>

        <motion.div
          style={{ x: leftShift }}
          className="absolute left-6 top-1/2 z-10 hidden max-w-xs -translate-y-1/2 md:left-12 md:block"
        >
          <div className="mb-4 flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[oklch(0.55_0.18_250)]" />
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.25em] text-[oklch(0.45_0.12_250)]">
              01 / google cloud
            </span>
          </div>
          <h2 className="font-display text-4xl font-semibold leading-[0.95] tracking-tight text-[oklch(0.25_0.08_255)] md:text-5xl lg:text-6xl">
            google cloud
            <br />
            engineer
          </h2>
          <p className="mt-4 max-w-[22ch] text-sm leading-relaxed text-[oklch(0.4_0.05_255)]">
            Designing and automating GCP platforms — GKE, Cloud Run, Cloud SQL, VPC and IAM — as
            Terraform-managed Infrastructure-as-Code.
          </p>
          <div className="mt-6 flex flex-wrap gap-1.5">
            {cloudSkills.map((s) => (
              <span
                key={s}
                className="rounded-full border border-[oklch(0.55_0.18_250/0.25)] bg-[oklch(0.55_0.18_250/0.08)] px-2.5 py-1 font-mono-tech text-[10px] text-[oklch(0.35_0.14_255)]"
              >
                {s}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          style={{ x: rightShift }}
          className="absolute right-6 top-1/2 z-10 hidden max-w-xs -translate-y-1/2 text-right md:right-12 md:block"
        >
          <div className="mb-4 flex items-center justify-end gap-2">
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
              02 / product
            </span>
            <span className="h-1.5 w-1.5 rounded-full bg-foreground" />
          </div>
          <h2 className="font-display text-4xl font-semibold leading-[0.95] tracking-tight md:text-5xl lg:text-6xl">
            &lt;developer /&gt;
          </h2>
          <p className="mt-4 ml-auto max-w-[24ch] text-sm leading-relaxed text-muted-foreground">
            React.js, Java and Spring Boot developer delivering enterprise healthcare solutions.
          </p>
          <div className="mt-6 flex flex-wrap justify-end gap-1.5">
            {devSkills.map((s) => (
              <span
                key={s}
                className="rounded-full border border-border bg-secondary px-2.5 py-1 font-mono-tech text-[10px] text-foreground/80"
              >
                {s}
              </span>
            ))}
          </div>
        </motion.div>

        <div className="relative z-10 flex flex-col items-center px-6 pt-24 pb-40 md:pt-16">
          <div className="mb-6 flex items-center gap-3 font-mono-tech text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
            <span>GCP Cloud Engineer</span>
            <span className="h-px w-8 bg-border" />
            <span>3.8+ years</span>
          </div>

          <div className="relative aspect-[3/4] w-[280px] overflow-hidden rounded-2xl shadow-[0_40px_80px_-30px_oklch(0.2_0.05_260/0.35)] ring-1 ring-black/5 md:w-[380px] lg:w-[440px]">
            <motion.img
              src={kiranCloud}
              alt="Kiran Atyam"
              width={1024}
              height={1024}
              style={{ opacity: mounted ? cloudOpacity : 1 }}
              className="absolute inset-0 h-full w-full object-cover object-top"
            />
            <motion.img
              src={kiranDev}
              alt=""
              aria-hidden
              width={1024}
              height={1024}
              style={{ opacity: mounted ? devOpacity : 0.5, clipPath: devClip }}
              className="absolute inset-0 h-full w-full object-cover object-top"
            />
            <img
              src={kiranPortrait.url}
              alt=""
              aria-hidden
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-top opacity-0"
            />

            <motion.div
              style={{ left: dividerPct }}
              className="pointer-events-none absolute top-0 h-full w-px -translate-x-1/2 bg-white/60 mix-blend-overlay"
            />

            <div className="pointer-events-none absolute left-3 top-3 flex items-center gap-1 rounded-full bg-white/70 px-2 py-0.5 font-mono-tech text-[9px] uppercase tracking-widest text-[oklch(0.35_0.14_255)] backdrop-blur">
              <span className="h-1 w-1 rounded-full bg-[oklch(0.6_0.2_240)]" /> gcp
            </div>
            <div className="pointer-events-none absolute right-3 top-3 flex items-center gap-1 rounded-full bg-black/70 px-2 py-0.5 font-mono-tech text-[9px] uppercase tracking-widest text-white backdrop-blur">
              dev <span className="h-1 w-1 rounded-full bg-white" />
            </div>
          </div>

          <h1 className="mt-8 text-center font-display text-3xl font-semibold tracking-tight md:text-4xl">
            Kiran Atyam
          </h1>
          <p className="mt-2 max-w-md text-center text-sm text-muted-foreground">
            Google Cloud engineer and full stack developer — GCP infrastructure, GKE and Terraform
            automation for enterprise healthcare platforms.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#work"
              className="group inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm font-medium text-background shadow-[0_10px_30px_-12px_oklch(0.2_0.05_260/0.5)] transition-all hover:-translate-y-0.5 hover:shadow-[0_16px_36px_-14px_oklch(0.2_0.05_260/0.55)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              View Projects
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
            <a
              href={RESUME_URL}
              download={RESUME_DOWNLOAD_NAME}
              onClick={() => trackResumeDownload("hero")}
              aria-label="Download Kiran Atyam's resume as a PDF file"
              className="group inline-flex items-center gap-2 rounded-full border border-border bg-white px-5 py-3 text-sm font-medium transition-all hover:-translate-y-0.5 hover:border-foreground/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <Download
                className="h-4 w-4 transition-transform group-hover:translate-y-0.5"
                aria-hidden="true"
              />
              Download Resume
              <span className="font-mono-tech text-[10px] uppercase tracking-widest text-muted-foreground">
                pdf
              </span>
            </a>
            <button
              type="button"
              onClick={() => setPreviewOpen(true)}
              aria-haspopup="dialog"
              aria-label="View Kiran Atyam's resume in a preview window"
              className="group inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <FileText className="h-4 w-4" aria-hidden="true" />
              View Resume
            </button>
            <Link
              to="/resume"
              className="group inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              Print View
            </Link>
          </div>
          <p className="mt-3 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            resume updated {RESUME_UPDATED}
            {downloads > 0 ? ` · ${downloads} download${downloads === 1 ? "" : "s"}` : ""}
          </p>
        </div>

        <div className="absolute inset-x-0 bottom-0 z-10 border-t border-border/60 bg-background/60 backdrop-blur">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4 md:px-12">
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.25em] text-muted-foreground">
              move cursor · reveal side
            </span>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-[11px] text-muted-foreground">
              {highlights.map((h, i) => (
                <span key={h} className="flex items-center gap-2">
                  {i > 0 && <span className="h-1 w-1 rounded-full bg-border" />}
                  <span className="font-medium text-foreground/70">{h}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="work" className="border-t border-border bg-white">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-24 md:grid-cols-2 md:px-12">
          <div>
            <span className="font-mono-tech text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
              — selected work
            </span>
            <h3 className="mt-4 font-display text-3xl font-semibold tracking-tight md:text-4xl">
              Enterprise healthcare, engineered on Google Cloud.
            </h3>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
              3.5 years at Tata Consultancy Services running production workloads on Google Cloud
              for Siemens Healthineers and GSK — Terraform-provisioned VPCs, GKE and Cloud Run
              services, Cloud SQL and BigQuery data flows, Cloud Build and GitHub Actions pipelines,
              with Cloud Monitoring on top.
            </p>
          </div>

          <div id="skills" className="grid grid-cols-2 gap-3 self-center">
            {[
              "GKE",
              "Cloud Run",
              "Compute Engine",
              "Cloud SQL",
              "BigQuery",
              "Pub/Sub",
              "Cloud Storage",
              "IAM",
              "VPC / Networking",
              "Cloud Build",
              "Artifact Registry",
              "Secret Manager",
              "Cloud Monitoring",
              "Terraform",
              "Docker",
              "Kubernetes",
              "GitHub Actions",
              "CI/CD",
              "Java",
              "Spring Boot",
              "React.js",
              "JavaScript",
              "SQL",
              "Oracle",
            ].map((s) => (
              <div
                key={s}
                className="rounded-lg border border-border bg-secondary/50 px-3 py-2.5 font-mono-tech text-xs text-foreground/80 transition-colors hover:border-foreground/30 hover:bg-white"
              >
                {s}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="border-t border-border bg-secondary/30">
        <div className="mx-auto max-w-7xl px-6 py-24 md:px-12">
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
            — contact
          </span>
          <h3 className="mt-4 font-display text-3xl font-semibold tracking-tight md:text-4xl">
            Let&apos;s build something together.
          </h3>
          <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground">
            Open to Google Cloud / DevOps and full stack engineering roles. The fastest way to reach
            me is email.
          </p>

          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Mail, label: "Email", value: PROFILE.email, href: `mailto:${PROFILE.email}` },
              { icon: Phone, label: "Phone", value: PROFILE.phone, href: PROFILE.phoneHref },
              { icon: Github, label: "GitHub", value: PROFILE.githubLabel, href: PROFILE.github },
              {
                icon: Linkedin,
                label: "LinkedIn",
                value: PROFILE.linkedinLabel,
                href: PROFILE.linkedin,
              },
            ].map(({ icon: Icon, label, value, href }) => {
              const external = href.startsWith("http");
              return (
                <a
                  key={label}
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  aria-label={`${label}: ${value}`}
                  className="group flex items-start gap-3 rounded-xl border border-border bg-white px-4 py-4 transition-all hover:-translate-y-0.5 hover:border-foreground/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                >
                  <Icon
                    className="mt-0.5 h-4 w-4 text-muted-foreground transition-colors group-hover:text-foreground"
                    aria-hidden="true"
                  />
                  <span className="min-w-0">
                    <span className="block font-mono-tech text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                      {label}
                    </span>
                    <span className="mt-1 block truncate text-sm font-medium">{value}</span>
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      <footer className="border-t border-border py-8 text-center text-xs text-muted-foreground">
        © 2026 Kiran Atyam · Google Cloud Engineer & Full Stack Developer
      </footer>

      <ResumePreviewDialog open={previewOpen} onOpenChange={setPreviewOpen} />
    </main>
  );
}
