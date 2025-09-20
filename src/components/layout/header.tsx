import { Github, Instagram, Linkedin } from "lucide-react";

export default function Header() {
  return (
    <header className="flex items-center justify-between shadow p-4">
      <div>
        <h1 className="text-xl font-bold">Portfólio</h1>
      </div>
      <nav>
        <ul className="flex gap-6 text-gray-600">
          <li><a href="#skills" className="hover:text-blue-600">Habilidades</a></li>
          <li><a href="#projects" className="hover:text-blue-600">Projetos</a></li>
          <li><a href="#about" className="hover:text-blue-600">Sobre</a></li>
          <li><a href="#contact" className="hover:text-blue-600">Contato</a></li>
        </ul>
      </nav>

      <div className="flex gap-4">
        <Github/>
        <Instagram/>
        <Linkedin/>
      </div>
    </header>
  );
}
