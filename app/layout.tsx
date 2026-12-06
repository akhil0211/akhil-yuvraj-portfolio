import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Akhil Yuvraj | Finance & Business Portfolio",
  description: "Portfolio of Akhil Yuvraj — MBA candidate, finance and marketing internship candidate, researcher and entrepreneur."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
