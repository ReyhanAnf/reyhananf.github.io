import type { Metadata } from "next";
import { fonts } from "./fonts";
import "./globals.css";
import Credit from "./components/pack/credit";
import { MainNav } from "./components/pack/main-nav";
import { Providers } from "./providers";

export const metadata: Metadata = {
  title: "Reyhan Andrea Firdaus - Full Stack Web Developer",
  description: "Full stack web developer building clear, dependable web applications. Experienced shipping projects with Laravel, Livewire, Vue, and Blade, and currently exploring Go.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${fonts.jakarta.variable} ${fonts.jetbrainsMono.variable}`} suppressHydrationWarning>
      <body className="relative flex min-h-screen flex-col bg-background font-sans text-foreground antialiased">
        <Providers>
          <a href="#main-content" className="skip-link">Skip to content</a>
          <MainNav />
          <div id="main-content" tabIndex={-1} className="flex-grow">{children}</div>
          <Credit />
        </Providers>
      </body>
    </html>
  );
}
