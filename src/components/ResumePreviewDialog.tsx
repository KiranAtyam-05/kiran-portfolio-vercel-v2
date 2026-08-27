import { Download, ExternalLink, Printer } from "lucide-react";
import { Link } from "@tanstack/react-router";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { RESUME_URL, RESUME_DOWNLOAD_NAME, RESUME_UPDATED } from "@/config/resume";
import { trackResumeDownload } from "@/lib/resume-analytics";

export function ResumePreviewDialog({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl gap-4 p-4 sm:p-6">
        <DialogHeader className="text-left">
          <DialogTitle className="font-display text-lg">Resume preview</DialogTitle>
          <DialogDescription>
            Kiran Atyam — Full Stack Developer &amp; Cloud Engineer · updated {RESUME_UPDATED}
          </DialogDescription>
        </DialogHeader>

        <div className="overflow-hidden rounded-lg border border-border bg-secondary/40">
          <object
            data={`${RESUME_URL}#view=FitH`}
            type="application/pdf"
            aria-label="Kiran Atyam resume PDF preview"
            className="h-[60vh] w-full"
          >
            <div className="flex h-[60vh] flex-col items-center justify-center gap-3 p-6 text-center text-sm text-muted-foreground">
              <p>Your browser can&apos;t display PDFs inline.</p>
              <a
                href={RESUME_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 font-medium text-foreground"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                Open PDF in a new tab
              </a>
            </div>
          </object>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <a
            href={RESUME_URL}
            download={RESUME_DOWNLOAD_NAME}
            onClick={() => trackResumeDownload("preview-modal")}
            aria-label="Download Kiran Atyam's resume as a PDF file"
            className="inline-flex items-center gap-2 rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background transition-colors hover:bg-foreground/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            Download PDF
          </a>
          <Link
            to="/resume"
            className="inline-flex items-center gap-2 rounded-full border border-border px-4 py-2 text-sm font-medium transition-colors hover:border-foreground/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            Print-friendly version
          </Link>
          <a
            href={RESUME_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
            Open in new tab
          </a>
        </div>
      </DialogContent>
    </Dialog>
  );
}
