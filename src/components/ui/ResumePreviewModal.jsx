import { useEffect, useRef, useState } from 'react';
import { X, Download, ExternalLink, AlertCircle, FileText } from 'lucide-react';
import { Button } from './Button';
import { profile } from '../../data/profile';

export function ResumePreviewModal({ isOpen, onClose }) {
  const dialogRef = useRef(null);
  const [pdfStatus, setPdfStatus] = useState('checking'); // 'checking' | 'ready' | 'error'

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    let cancelled = false;
    setPdfStatus('checking');

    window
      .fetch(profile.resumePath, { method: 'HEAD' })
      .then((res) => {
        if (cancelled) return;
        const contentType = res.headers.get('content-type') || '';
        if (!res.ok || !contentType.toLowerCase().includes('pdf')) {
          setPdfStatus('error');
        } else {
          setPdfStatus('ready');
        }
      })
      .catch(() => {
        if (!cancelled) setPdfStatus('error');
      });

    return () => {
      cancelled = true;
    };
  }, [isOpen]);

  const handleBackdropClick = (event) => {
    if (event.target === dialogRef.current) {
      onClose();
    }
  };

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={handleBackdropClick}
      aria-labelledby="resume-modal-title"
      className="m-auto w-[calc(100%-1.5rem)] max-w-5xl rounded-2xl border border-border-default bg-bg-card p-0 text-evergreen shadow-2xl backdrop:bg-evergreen/50"
    >
      {isOpen && (
        <div className="flex flex-col max-h-[92vh]">
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-default bg-bg-primary px-5 py-4 sm:px-6">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-border-default bg-bg-sage text-moss">
                <FileText className="h-4 w-4" aria-hidden="true" />
              </div>
              <div>
                <h2
                  id="resume-modal-title"
                  className="font-display text-lg font-bold text-evergreen sm:text-xl"
                >
                  My Resume
                </h2>
                <p className="font-mono text-xs text-text-secondary">
                  {profile.name} · resume.pdf
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <Button
                variant="secondary"
                size="sm"
                href={profile.resumePath}
                target="_blank"
                rel="noopener noreferrer"
              >
                Open in New Tab
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </Button>

              <Button
                variant="primary"
                size="sm"
                href={profile.resumePath}
                download="resume.pdf"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                Download PDF
              </Button>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close resume preview"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border-default bg-bg-card text-text-secondary transition-colors hover:border-accent hover:text-evergreen cursor-pointer"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Embedded PDF Viewer */}
          <div className="flex-1 bg-bg-sage/45 p-3 sm:p-5">
            {pdfStatus === 'error' ? (
              <div className="flex h-[60vh] flex-col items-center justify-center gap-4 rounded-xl border border-terracotta/50 bg-bg-sand p-6 text-center">
                <AlertCircle className="h-8 w-8 text-terracotta" aria-hidden="true" />
                <div className="space-y-1 max-w-md">
                  <p className="font-display text-base font-semibold text-evergreen">
                    Unable to load the embedded PDF preview
                  </p>
                  <p className="text-sm text-text-secondary">
                    You can still open the resume directly in a new browser tab or download the PDF file.
                  </p>
                </div>
                <div className="flex flex-wrap justify-center gap-3">
                  <Button
                    variant="secondary"
                    size="sm"
                    href={profile.resumePath}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Open in New Tab
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </Button>
                  <Button
                    variant="primary"
                    size="sm"
                    href={profile.resumePath}
                    download="resume.pdf"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    Download PDF
                  </Button>
                </div>
              </div>
            ) : (
              <iframe
                src={profile.resumePath}
                title="Manthan Prasanna Kore — Resume PDF"
                className="h-[68vh] w-full rounded-xl border border-border-default bg-white sm:h-[74vh]"
              />
            )}
          </div>
        </div>
      )}
    </dialog>
  );
}
