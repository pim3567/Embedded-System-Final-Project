import type { Metadata } from "next";
import type { ReactNode } from "react";
import { SocketProvider } from "@/providers/SocketProvider";
import "./globals.css";

export const metadata: Metadata = {
  title: "Color Memory Game",
  description: "A hardware-controlled color memory game.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <SocketProvider>{children}</SocketProvider>
      </body>
    </html>
  );
}
