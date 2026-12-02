import { Signika_Negative, Nunito_Sans } from "next/font/google";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import "./globals.css";

const display = Signika_Negative({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-display",
});

const sans = Nunito_Sans({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-ui",
});

export const metadata = {
  title: {
    default: "Ni-Wakati Sports Africa",
    template: "%s · Ni-Wakati Sports Africa",
  },
  description:
    "Ni-Wakati Sports Africa is a Nairobi non-profit using emerging sports, girls' football, adaptive play, and a CONIFA football identity so more young people can play.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body>
        <SiteHeader />
        <main id="content">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
