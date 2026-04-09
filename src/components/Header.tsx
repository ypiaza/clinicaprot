import { useState } from 'react';
import { motion } from 'motion/react';
import { FaHeart } from 'react-icons/fa';
import { HiMenu, HiX } from 'react-icons/hi';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100"
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center">
              <FaHeart className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-semibold text-gray-900">Clínica Prototype</span>
          </div>

          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollToSection('inicio')} className="cursor-pointer text-gray-700 hover:text-blue-600 transition-colors">
              Início
            </button>
            <button onClick={() => scrollToSection('sobre')} className="cursor-pointer text-gray-700 hover:text-blue-600 transition-colors">
              Sobre
            </button>
            <button onClick={() => scrollToSection('servicos')} className="cursor-pointer text-gray-700 hover:text-blue-600 transition-colors">
              Serviços
            </button>
            <button onClick={() => scrollToSection('depoimentos')} className="cursor-pointer text-gray-700 hover:text-blue-600 transition-colors">
              Depoimentos
            </button>
            <button onClick={() => scrollToSection('contato')} className="cursor-pointer text-gray-700 hover:text-blue-600 transition-colors">
              Contato
            </button>
          </nav>

          {/* CTA Button */}
          <motion.button
            className="cursor-pointer hidden md:block px-6 py-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => window.open('https://wa.me/5511999999999', '_blank')}
          >
            Agendar Consulta
          </motion.button>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <HiX className="w-6 h-6" /> : <HiMenu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <motion.div
          className="md:hidden bg-white border-t border-gray-100"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
        >
          <nav className="flex flex-col p-4 gap-4">
            <button onClick={() => scrollToSection('inicio')} className="text-gray-700 hover:text-blue-600 transition-colors text-left">
              Início
            </button>
            <button onClick={() => scrollToSection('sobre')} className="text-gray-700 hover:text-blue-600 transition-colors text-left">
              Sobre
            </button>
            <button onClick={() => scrollToSection('servicos')} className="text-gray-700 hover:text-blue-600 transition-colors text-left">
              Serviços
            </button>
            <button onClick={() => scrollToSection('depoimentos')} className="text-gray-700 hover:text-blue-600 transition-colors text-left">
              Depoimentos
            </button>
            <button onClick={() => scrollToSection('contato')} className="text-gray-700 hover:text-blue-600 transition-colors text-left">
              Contato
            </button>
            <button
              className="px-6 py-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors"
              onClick={() => window.open('https://wa.me/5511999999999', '_blank')}
            >
              Agendar Consulta
            </button>
          </nav>
        </motion.div>
      )}
    </motion.header>
  );
}
