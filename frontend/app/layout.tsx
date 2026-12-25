import type { Metadata } from "next";
import localFont from "next/font/local";
import { Suspense } from "react";
import "./globals.css";
import { TooltipProvider } from "@/components/ui/tooltip";
import { FilterProvider } from "@/hooks/useFilters";
import { RightSidebarProvider } from "@/hooks/useRightSidebar";
import { AppShell } from '@/components/AppShell'

// Fonts are bundled rather than fetched with next/font/google: Google sometimes
// returns URLs that Turbopack cannot parse, which fails the build.
const geistSans = localFont({
  variable: "--font-geist-sans",
  src: "./fonts/geist-100-900-normal.woff2",
  weight: "100 900",
});

const geistMono = localFont({
  variable: "--font-geist-mono",
  src: "./fonts/geist-mono-100-900-normal.woff2",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "EziHR - Attendance Management",
  description: "Employee attendance tracking and management system",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col overflow-x-hidden">
        <FilterProvider>
          <RightSidebarProvider>
            <TooltipProvider>
              <Suspense fallback={null}>
                <AppShell>{children}</AppShell>
              </Suspense>
            </TooltipProvider>
          </RightSidebarProvider>
        </FilterProvider>
      </body>
    </html>
  );
}
