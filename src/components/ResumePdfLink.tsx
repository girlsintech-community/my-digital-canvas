import { useEffect, useState, type ReactNode } from "react";
import { useQuery } from "@tanstack/react-query";

const ResumePdfLink = ({ url, children, className, download }: {
  url: string; children: ReactNode; className?: string; download?: string;
}) => {
  const [blobUrl, setBlobUrl] = useState<string>();
  const pdf = useQuery({
    queryKey: ["resume-pdf", url],
    queryFn: async () => {
      const response = await fetch(url);
      if (!response.ok) throw new Error("Unable to load PDF");
      const blob = await response.blob();
      if ((await blob.slice(0, 5).text()) !== "%PDF-") throw new Error("Invalid PDF response");
      return new Blob([blob], { type: "application/pdf" });
    },
    enabled: Boolean(url),
    staleTime: Infinity,
    retry: 1,
  });

  useEffect(() => {
    if (!pdf.data) return;
    const objectUrl = URL.createObjectURL(pdf.data);
    setBlobUrl(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [pdf.data]);

  if (pdf.isError) return (
    <button className={className} onClick={() => pdf.refetch()}>Retry PDF</button>
  );

  return (
    <a href={blobUrl} target={download ? undefined : "_blank"} rel="noopener noreferrer"
      download={download} className={className} aria-disabled={!blobUrl}
      onClick={(event) => { if (!blobUrl) event.preventDefault(); }}
      title={!blobUrl ? "Preparing PDF…" : undefined}>
      {blobUrl ? children : "Preparing PDF…"}
    </a>
  );
};

export default ResumePdfLink;