// src/app/layout.tsx
import "./globals.css";
import { ReactNode } from "react";

export const metadata = {
  title: "New Simple Project",
  description: "Another simple Next.js project example",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header>🌟 My New Project 🌟</header>
        <main>{children}</main>
        <footer>© 2025 My New Project</footer>
      </body>
    </html>
  );
}
