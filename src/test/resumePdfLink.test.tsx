import { afterEach, describe, expect, it, vi } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import ResumePdfLink from "@/components/ResumePdfLink";

afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

function showLink(download?: string) {
  return render(<QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retryDelay: 0 } } })}>
    <ResumePdfLink url="/resume.pdf" download={download}>View Resume</ResumePdfLink>
  </QueryClientProvider>);
}

describe("resume PDF delivery", () => {
  it("prepares a PDF blob before enabling a new tab", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, blob: async () => ({
      slice: () => ({ text: async () => "%PDF-" }),
    }) }));
    const createObjectURL = vi.fn((_blob: Blob) => "blob:verified-pdf");
    vi.stubGlobal("URL", { createObjectURL, revokeObjectURL: vi.fn() });
    showLink();
    const link = await screen.findByRole("link", { name: "View Resume" });
    expect(link).toHaveAttribute("href", "blob:verified-pdf");
    expect(link).toHaveAttribute("target", "_blank");
    expect(createObjectURL.mock.calls[0][0].type).toBe("application/pdf");
  });

  it("keeps the supplied filename when downloading the prepared PDF", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, blob: async () => ({
      slice: () => ({ text: async () => "%PDF-" }),
    }) }));
    vi.stubGlobal("URL", { createObjectURL: () => "blob:verified-pdf", revokeObjectURL: vi.fn() });
    showLink("resume_manik.pdf");
    expect(await screen.findByRole("link", { name: "View Resume" })).toHaveAttribute("download", "resume_manik.pdf");
  });

  it("does not open a returned HTML error page as a PDF", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: true, blob: async () => ({
      slice: () => ({ text: async () => "<html" }),
    }) }));
    const createObjectURL = vi.fn();
    vi.stubGlobal("URL", { createObjectURL, revokeObjectURL: vi.fn() });
    showLink();
    expect(await screen.findByRole("button", { name: "Retry PDF" })).toBeVisible();
    expect(createObjectURL).not.toHaveBeenCalled();
  });
});