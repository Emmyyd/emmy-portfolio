import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Emmy | Web Developer",
  description: "Portfolio of Emmy, a web developer based in Nigeria.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth h-full antialiased">
            <body className="min-h-full flex flex-col bg-[#fdf9f4]">
        {children}
      </body>
    </html>
  );
}