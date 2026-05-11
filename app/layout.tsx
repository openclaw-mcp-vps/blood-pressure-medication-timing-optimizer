import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BP Timing Optimizer – Blood Pressure Medication Timing",
  description: "Analyze your blood pressure readings and discover the optimal time to take your medication for better control."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <script defer src="https://umami.microtool.dev/script.js" data-website-id="5db3564a-401e-4b81-8561-49defe2267cf"></script>
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] font-sans antialiased">{children}</body>
    </html>
  );
}
