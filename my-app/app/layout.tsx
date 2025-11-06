import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Мой мини-сайт",
  description: "Next.js + TypeScript + Tailwind CSS",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body className="bg-black text-white">
        {/* Навигация */}
        <nav className="flex justify-center gap-10 py-6 bg-zinc-900 shadow-md">
          <Link href="/" className="hover:text-yellow-400 transition">Главная</Link>
          <Link href="/about" className="hover:text-yellow-400 transition">О нас</Link>
          <Link href="/contact" className="hover:text-yellow-400 transition">Контакты</Link>
        </nav>

        {/* Контент страницы */}
        <main className="min-h-screen flex flex-col items-center justify-center p-6">
          {children}
        </main>
      </body>
    </html>
  );
}
