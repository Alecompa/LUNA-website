import "./globals.css";
import type { Metadata } from "next";
import Header from "./components/header";
import Footer from "./components/footer";
import HashScroll from "./components/hash-scroll";
import { asset } from "@/lib/paths";
export const metadata: Metadata = {
  title: {
    default: "LUNA · Laboratory for Underground Nuclear Astrophysics",
    template: "%s · LUNA",
  },
  description:
    "Nuclear astrophysics at the Gran Sasso National Laboratories. Explore the LUNA experiments, publications and thermonuclear reaction rates.",
  alternates: {
    types: {
      "application/rss+xml": [
        { url: asset("/news/feed.xml"), title: "LUNA news" },
        { url: asset("/publications/feed.xml"), title: "LUNA publications" },
      ],
    },
  },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Header />
        <main id="main" data-pagefind-body>{children}</main>
        <Footer />
        <HashScroll />
      </body>
    </html>
  );
}
