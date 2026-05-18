import type { Metadata } from "next";
import { ReduxProvider } from "@/components/redux-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: "Redux Quiz App",
  description: "A standalone Next.js quiz app with Redux Toolkit and Tailwind CSS."
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <ReduxProvider>{children}</ReduxProvider>
      </body>
    </html>
  );
}
