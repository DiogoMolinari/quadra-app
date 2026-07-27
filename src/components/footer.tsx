// Componente de rodapé da aplicação.

import { Phone } from "lucide-react";
import { FaLinkedin } from "react-icons/fa";

export function Footer() {
    return (
        <footer className="w-full mt-10 border-t border-gray-700 py-6 text-center text-sm text-gray-400">
            <p>
                Desenvolvido por{" "}
                <span className="text-white font-medium">Diogo Molinari</span>
            </p>

            <div className="mt-2 flex items-center justify-center gap-4">
                <a
                    href="https://wa.me/5516997547092"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-green-400 hover:text-green-300 transition"
                >
                    <Phone size={14} />
                    WhatsApp
                </a>

                <a
                    href="https://linkedin.com/in/diogo-molinari"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-blue-400 hover:text-blue-300 transition"
                >
                    <FaLinkedin size={14} />
                    Linkedin
                </a>
            </div>

            <p className="mt-2 text-xs text-gray-500">
                © {new Date().getFullYear()} Diogo Molinari. Todos os direitos reservados.
            </p>
        </footer>
    );
}