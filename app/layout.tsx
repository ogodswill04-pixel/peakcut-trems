import type { Metadata } from "next"; import "./globals.css";
export const metadata: Metadata = { title: "PeakCut — Your content, moving", description: "Prepare and manage short-form video content with PeakCut." };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="en"><body>{children}</body></html>; }
