import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-black text-white text-center">
      <h1 className="text-5xl font-bold mb-6 text-yellow-400">
        🔥 Мой первый проект на Next.js
      </h1>
      <p className="text-lg mb-8">
        Это главная страница. Используй ссылки ниже, чтобы перейти на другие страницы 🚀
      </p>

      <div className="flex gap-6">
        <Link
          href="/about"
          className="bg-yellow-500 text-black px-6 py-3 rounded-xl hover:bg-yellow-400 transition"
        >
          О нас
        </Link>

        <Link
          href="/contact"
          className="bg-blue-500 text-white px-6 py-3 rounded-xl hover:bg-blue-400 transition"
        >
          Контакты
        </Link>
      </div>
    </main>
  );
}


