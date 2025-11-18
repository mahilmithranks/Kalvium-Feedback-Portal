import "./globals.css";
import { Inter } from "next/font/google";
import LayoutAnimation from "./_layoutAnimation";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "Kalvium Feedback Portal",
  description: "Official Kalvium Internal Feedback System",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <LayoutAnimation />
        {children}
      </body>
    </html>
  );
}
