import { ThemeContextProvider } from "@/components/context/theme-context";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <title>Dropbox Space Manager – Clean Up Your Dropbox Storage with ChatGPT</title>
        <meta
          name="description"
          content="A Dropbox-powered backend tool that enables ChatGPT to identify and clean up files contributing to storage bloat in your Dropbox account. Detect large files and duplicates, then safely clean them up."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />

        {/* Open Graph tags */}
        <meta property="og:title" content="Dropbox Space Manager – Clean Up Your Dropbox Storage with ChatGPT" />
        <meta property="og:description" content="A Dropbox-powered backend tool that enables ChatGPT to identify and clean up files contributing to storage bloat in your Dropbox account. Detect large files and duplicates, then safely clean them up." />
        <meta property="og:url" content="https://www.focuswithpurpose.com" />
        <meta property="og:type" content="website" />
        <meta property="og:image" content="/social-preview.png" />

        {/* Favicon & Icons */}
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" href="/favicon.ico" sizes="96x96" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" type="image/png" sizes="48x48" />
      </head>
      <body suppressHydrationWarning className={inter.className}>
        <ThemeContextProvider>{children}</ThemeContextProvider>
      </body>
    </html>
  );
}
