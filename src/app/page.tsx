"use client";
import { useState } from "react";

export default function Page() {
  const [page, setPage] = useState("home");

  const img = {
    home: "/images/home.jpg",
    about: "/images/about.jpg",
    contact: "/images/contact.jpg",
  };

  const Header = () => (
    <nav className="flex justify-between px-6 py-4 bg-blue-600 text-white">
      <h1>Premium Concert</h1>
      <div className="flex gap-6">
        {["home", "about", "contact"].map((p) => (
          <button key={p} onClick={() => setPage(p)}>
            {p}
          </button>
        ))}
      </div>
    </nav>
  );

  const Footer = () => (
    <footer className="text-center p-4 bg-blue-600 text-white mt-auto">
      © 2026
    </footer>
  );

  const Card = ({ title, text, image }: any) => (
    <div className="bg-white/20 backdrop-blur-lg p-6 rounded-xl text-center shadow-lg hover:scale-105 transition">
      <img src={image} className="w-full h-40 object-cover rounded mb-3"/>
      <h2 className="font-bold text-xl">{title}</h2>
      <p>{text}</p>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-r from-blue-400 to-purple-500 text-white">
      <Header />

      <div className="flex-1 p-6 flex items-center justify-center">
        {page === "home" && (
          <Card title="Welcome" text="Enjoy the concert" image={img.home}/>
        )}
        {page === "about" && (
          <Card title="About Event" text="K-pop vibes" image={img.about}/>
        )}
        {page === "contact" && (
          <Card title="Contact" text="email@concert.com" image={img.contact}/>
        )}
      </div>

      <Footer />
    </div>
  );
}