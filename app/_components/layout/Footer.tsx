import Link from 'next/link';
import { FaGithub, FaLinkedin, FaEnvelope, FaCog } from 'react-icons/fa';
import { BiCodeAlt } from 'react-icons/bi';

export function Footer() {
    const currentYear = 2026;

    return (
        <footer className="w-full bg-white/90 border-t border-slate-200/80 py-12 px-6">
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">

                {/* Lado Esquerdo: Identidade e Frase Técnica */}
                <div className="text-center md:text-left space-y-2">
                    <div className="flex items-center justify-center md:justify-start gap-2">
                        <span className="font-mono font-bold text-slate-900 text-base tracking-tight">
                            Gabriel Augusto
                        </span>
                        <span className="text-slate-400">|</span>
                        <span className="text-xs text-slate-600 font-medium flex items-center gap-1">
                            <FaCog className="w-3 h-3 text-slate-700 animate-spin" /> Mecânica
                            <span className="text-slate-300">&bull;</span>
                            <BiCodeAlt className="w-3.5 h-3.5 text-slate-700" /> Software
                        </span>
                    </div>
                    <p className="text-xs text-slate-500 max-w-sm">
                        Engenharia e desenvolvimento de sistemas integrados com foco em alta performance e minimalismo.
                    </p>
                </div>

                {/* Centro: Links Rápidos */}
                <div className="flex flex-wrap justify-center gap-6 text-xs font-medium text-slate-700">
                    <Link href="/" className="hover:text-black transition-colors">
                        Início
                    </Link>
                    <Link href="/projects/desenvolvimento" className="hover:text-black transition-colors">
                        Projetos Dev
                    </Link>
                    <Link href="/projects/engenharia" className="hover:text-black transition-colors">
                        Projetos Engenharia
                    </Link>
                    <Link href="/#contact" className="hover:text-black transition-colors">
                        Contato
                    </Link>
                </div>

                {/* Lado Direito: Redes Sociais */}
                <div className="flex items-center gap-3">
                    <a
                        href="https://github.com/gabrielaanascimento"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 rounded-full bg-slate-50 border border-slate-200 shadow-2xs flex items-center justify-center text-slate-800 hover:bg-slate-950 hover:text-white transition-all"
                        aria-label="GitHub"
                    >
                        <FaGithub className="w-4 h-4" />
                    </a>
                    <a
                        href="https://www.linkedin.com/in/gabriel-augusto-assis-nascimento-5342b3216/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 rounded-full bg-slate-50 border border-slate-200 shadow-2xs flex items-center justify-center text-slate-800 hover:bg-slate-950 hover:text-white transition-all"
                        aria-label="LinkedIn"
                    >
                        <FaLinkedin className="w-4 h-4" />
                    </a>
                    <a
                        href="mailto:gabrielaugustoassisnascimento@gmail.com"
                        className="w-10 h-10 rounded-full bg-slate-50 border border-slate-200 shadow-2xs flex items-center justify-center text-slate-800 hover:bg-slate-950 hover:text-white transition-all"
                        aria-label="E-mail"
                    >
                        <FaEnvelope className="w-4 h-4" />
                    </a>
                </div>

            </div>

            {/* Linha de Direitos Autorais */}
            <div className="max-w-6xl mx-auto mt-8 pt-6 border-t border-slate-200/70 text-center text-[11px] text-slate-500 font-mono">
                &copy; {currentYear} Gabriel Augusto. Todos os direitos reservados.
            </div>
        </footer>
    );
}
