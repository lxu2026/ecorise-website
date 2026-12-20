"use client";

import type { PDFDocumentProxy, RenderTask } from "pdfjs-dist";
import { useEffect, useRef, useState } from "react";

type PresentationViewerProps = {
  src: string;
  title: string;
  openHref: string;
  openLabel: string;
  slideCount?: number;
};

export function PresentationViewer({
  src,
  title,
  openHref,
  openLabel,
  slideCount,
}: PresentationViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pdfRef = useRef<PDFDocumentProxy | null>(null);
  const renderTaskRef = useRef<RenderTask | null>(null);

  const [pageNumber, setPageNumber] = useState(1);
  const [pageCount, setPageCount] = useState(0);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [containerWidth, setContainerWidth] = useState(0);
  const knownSlideCount = pageCount || slideCount || 0;
  const singleSlide = knownSlideCount === 1;

  useEffect(() => {
    const container = containerRef.current;
    if (!container) {
      return;
    }

    const updateWidth = () => {
      setContainerWidth(container.clientWidth);
    };

    updateWidth();
    const observer = new ResizeObserver(updateWidth);
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let cancelled = false;

    async function loadPresentation() {
      try {
        const pdfjs = await import("pdfjs-dist");
        pdfjs.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";
        const loadingTask = pdfjs.getDocument({ url: src });
        const pdf = await loadingTask.promise;

        if (cancelled) {
          await loadingTask.destroy();
          return;
        }

        pdfRef.current = pdf;
        setPageCount(pdf.numPages);
        setPageNumber(1);
        setStatus("ready");
      } catch {
        if (!cancelled) {
          setStatus("error");
        }
      }
    }

    void loadPresentation();

    return () => {
      cancelled = true;
      renderTaskRef.current?.cancel();
      const pdf = pdfRef.current;
      pdfRef.current = null;
      if (pdf) {
        void pdf.loadingTask.destroy();
      }
    };
  }, [src]);

  useEffect(() => {
    const pdf = pdfRef.current;
    const canvas = canvasRef.current;
    if (!pdf || !canvas || status !== "ready" || containerWidth === 0) {
      return;
    }

    const pdfDoc = pdf;
    const canvasEl = canvas;
    let cancelled = false;

    async function renderPage() {
      try {
        renderTaskRef.current?.cancel();
        const page = await pdfDoc.getPage(pageNumber);
        if (cancelled) {
          return;
        }

        const unscaled = page.getViewport({ scale: 1 });
        const scale = containerWidth / unscaled.width;
        const viewport = page.getViewport({ scale });
        const outputScale = window.devicePixelRatio || 1;
        const context = canvasEl.getContext("2d");

        if (!context) {
          setStatus("error");
          return;
        }

        canvasEl.width = Math.floor(viewport.width * outputScale);
        canvasEl.height = Math.floor(viewport.height * outputScale);
        canvasEl.style.width = `${viewport.width}px`;
        canvasEl.style.height = `${viewport.height}px`;
        context.setTransform(outputScale, 0, 0, outputScale, 0, 0);

        const renderTask = page.render({ canvas: canvasEl, viewport });
        renderTaskRef.current = renderTask;
        await renderTask.promise;
      } catch (error) {
        if (
          !cancelled &&
          !(error instanceof Error && error.name === "RenderingCancelledException")
        ) {
          setStatus("error");
        }
      }
    }

    void renderPage();

    return () => {
      cancelled = true;
      renderTaskRef.current?.cancel();
    };
  }, [containerWidth, pageNumber, status]);

  const goToPage = (nextPage: number) => {
    if (pageCount === 0) {
      return;
    }
    setPageNumber(Math.min(pageCount, Math.max(1, nextPage)));
  };

  return (
    <div className="overflow-hidden rounded-2xl bg-[#fafaf8] shadow-lg ring-1 ring-slate-200/80">
      <div className="flex flex-col gap-3 border-b border-slate-200 bg-white px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <div>
          <p className="text-sm font-semibold text-[#1b4332]">{title}</p>
          <p className="mt-1 text-sm text-slate-500">
            {pageCount > 0
              ? `Slide ${pageNumber} of ${pageCount}`
              : singleSlide
                ? "Loading slide"
                : "Loading slides"}
          </p>
        </div>
        <a
          href={openHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center text-sm font-semibold text-[#315630] transition-colors hover:text-ecorise-600"
        >
          {openLabel}
          <span aria-hidden="true" className="ml-1">
            →
          </span>
        </a>
      </div>

      <div
        tabIndex={0}
        role="region"
        aria-label={singleSlide ? `${title} slide` : `${title} slides`}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") {
            event.preventDefault();
            goToPage(pageNumber + 1);
          }
          if (event.key === "ArrowLeft") {
            event.preventDefault();
            goToPage(pageNumber - 1);
          }
        }}
        className="bg-[#1b4332]/5 px-3 py-4 outline-none focus-visible:ring-2 focus-visible:ring-[#1b4332] sm:px-5"
      >
        <div ref={containerRef} className="w-full">
        {status === "error" ? (
          <p className="px-2 py-16 text-center text-sm leading-relaxed text-slate-600">
            The presentation could not be displayed here. Use the link above to open the full
            presentation.
          </p>
        ) : (
          <div className="flex min-h-[220px] items-center justify-center">
            {status === "loading" ? (
              <p className="text-sm text-slate-500">Loading presentation…</p>
            ) : null}
            <canvas
              ref={canvasRef}
              className={`h-auto max-w-full rounded-lg bg-white shadow-md ${
                status === "ready" ? "block" : "hidden"
              }`}
            />
          </div>
        )}
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-slate-200 bg-white px-4 py-4 sm:px-5">
        <button
          type="button"
          onClick={() => goToPage(pageNumber - 1)}
          disabled={status !== "ready" || pageNumber <= 1}
          className="rounded-full border-2 border-[#1b4332] bg-white px-5 py-2 text-sm font-semibold text-[#1b4332] transition-colors hover:bg-[#c1eb84] disabled:cursor-not-allowed disabled:border-slate-200 disabled:text-slate-400 disabled:hover:bg-white"
        >
          Previous
        </button>
        <p className="text-sm font-semibold text-[#1b4332]">
          {pageCount > 0 ? `${pageNumber} / ${pageCount}` : "—"}
        </p>
        <button
          type="button"
          onClick={() => goToPage(pageNumber + 1)}
          disabled={status !== "ready" || pageNumber >= pageCount}
          className="rounded-full bg-[#315630] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#1b4332] disabled:cursor-not-allowed disabled:bg-slate-300"
        >
          Next
        </button>
      </div>
    </div>
  );
}
