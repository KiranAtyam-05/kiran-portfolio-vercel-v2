export const PROFILE = {
  name: "Kiran Atyam",
  role: "Google Cloud (GCP) Engineer & Full Stack Developer",
  email: "atyamkiran057@gmail.com",
  phone: "7013797454",
  phoneHref: "tel:+917013797454",
  github: "https://github.com/KiranAtyam-05",
  githubLabel: "github.com/KiranAtyam-05",
  linkedin: "https://www.linkedin.com/in/kiran-atyam-70ba77205",
  linkedinLabel: "linkedin.com/in/kiran-atyam-70ba77205",
  location: "India",
} as const;

export const RESUME_SUMMARY =
  "Google Cloud (GCP) engineer with 3.5+ years at Tata Consultancy Services building and automating cloud infrastructure for enterprise healthcare platforms (Siemens Healthineers, GSK). Hands-on with GKE, Cloud Run, Compute Engine, Cloud SQL, BigQuery, Pub/Sub, IAM and VPC networking, provisioned as Infrastructure-as-Code with Terraform and shipped through Cloud Build / GitHub Actions CI/CD. Backed by strong full stack delivery in React.js, TypeScript, Java and Spring Boot.";

export const EXPERIENCE = [
  {
    company: "Tata Consultancy Services",
    title: "Cloud Engineer / Full Stack Developer",
    period: "2022 — Present",
    location: "India",
    bullets: [
      "Designed and automated GCP landing-zone resources — VPCs, subnets, firewall rules, IAM roles, service accounts and Cloud Storage buckets — with reusable Terraform modules, cutting manual provisioning and configuration drift.",
      "Deployed and operated containerized workloads on Google Kubernetes Engine (GKE) and Cloud Run, including autoscaling, health probes, rolling releases and secret management via Secret Manager.",
      "Built CI/CD pipelines with Cloud Build and GitHub Actions covering build, test, image push to Artifact Registry and gated deployments across dev/QA/prod projects.",
      "Managed data services on Cloud SQL and Oracle, plus reporting datasets in BigQuery, with Pub/Sub for event-driven service integration.",
      "Set up observability with Cloud Monitoring, Cloud Logging and alerting policies; handled production incidents, root-cause analysis and cost optimisation of GCP resources.",
      "Delivered the application layer for the same platforms in React.js + TypeScript and Spring Boot REST APIs used by clinical and business teams.",
    ],
  },
] as const;

export const SKILL_GROUPS = [
  {
    label: "Google Cloud",
    items: [
      "GKE",
      "Cloud Run",
      "Compute Engine",
      "Cloud SQL",
      "BigQuery",
      "Pub/Sub",
      "Cloud Storage",
      "IAM",
      "VPC & Networking",
      "Cloud Build",
      "Artifact Registry",
      "Cloud Monitoring & Logging",
      "Secret Manager",
    ],
  },
  { label: "IaC & DevOps", items: ["Terraform", "Docker", "Kubernetes", "CI/CD", "GitHub Actions", "Helm"] },
  { label: "Backend", items: ["Java", "Spring Boot", "REST APIs", "Microservices"] },
  { label: "Frontend", items: ["React.js", "TypeScript", "JavaScript", "HTML5", "CSS3"] },
  { label: "Data", items: ["SQL", "Oracle", "PL/SQL", "BigQuery SQL"] },
  { label: "Practices", items: ["Agile / Scrum", "Cloud Cost Optimisation", "SRE Support", "Release Management"] },
] as const;

export const PROJECTS = [
  {
    name: "GCP Infrastructure Automation (Terraform)",
    detail:
      "Authored reusable Terraform modules for VPCs, GKE clusters, Cloud SQL instances, IAM bindings and buckets, with remote state in GCS and environment-scoped workspaces for repeatable, reviewable infrastructure.",
  },
  {
    name: "GKE & Cloud Run Platform Delivery",
    detail:
      "Containerized Spring Boot and Node services, published images to Artifact Registry and deployed to GKE / Cloud Run with autoscaling, blue-green style rollouts and Cloud Monitoring dashboards.",
  },
  {
    name: "Siemens Healthineers — Enterprise Healthcare Platform on GCP",
    detail:
      "Cloud engineering and full stack delivery for a large healthcare platform: secure integrations, Cloud SQL data flows and React front-end modules.",
  },
  {
    name: "GSK Healthcare — Business Application Suite",
    detail:
      "Spring Boot services and React features with BigQuery/SQL reporting datasets used by business stakeholders.",
  },
] as const;
