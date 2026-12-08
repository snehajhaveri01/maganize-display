import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Visual Creatures — Moving Images, Made with Intent",
  description:
    "An independent creative studio working across animation, visual effects, and color.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
