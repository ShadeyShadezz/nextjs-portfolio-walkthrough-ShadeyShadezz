import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import './globals.css';

export const metadata = {
  title: 'Williams Reload Portfolio',
  description: 'A Next.js + Tailwind portfolio styled after Persona 3 Reload',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
