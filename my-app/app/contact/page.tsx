export default function Contact() {
  return (
    <div className="text-center">
      <h1 className="text-5xl font-bold mb-6 text-yellow-400">📞 Контакты</h1>
      <p className="text-lg text-gray-300 max-w-xl mx-auto mb-6">
        Свяжитесь с нами через Telegram или Email 📬
      </p>
      <a
        href="mailto:example@gmail.com"
        className="bg-yellow-400 text-black px-6 py-3 rounded-full font-semibold hover:bg-yellow-500 transition"
      >
        Написать
      </a>
    </div>
  );
}
