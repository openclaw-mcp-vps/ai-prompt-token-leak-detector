import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Prompt Token Leak Detector – Find Hidden Token Waste",
  description: "Scan AI prompts for unnecessary tokens, redundant context, and bloated system messages that inflate costs without improving output."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="9c13da08-d96d-416d-bb5d-fbbd82a2f1ee"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] font-sans antialiased">{children}</body>
    </html>
  );
}
