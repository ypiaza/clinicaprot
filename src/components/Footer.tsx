import { FaHeart, FaFacebook, FaInstagram, FaLinkedin } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center">
                <FaHeart className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl">ClínicaPrototype</span>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Cuidando da sua saúde com excelência há mais de 15 anos.
            </p>
          </div>

          <div>
            <h3 className="text-lg mb-4">Horário de Funcionamento</h3>
            <p className="text-gray-400">Segunda a Sexta: 8h às 18h</p>
            <p className="text-gray-400">Sábado: 8h às 13h</p>
            <p className="text-gray-400">Domingo: Fechado</p>
          </div>

          <div>
            <h3 className="text-lg mb-4">Redes Sociais</h3>
            <div className="flex gap-4">
              <button className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors">
                <FaFacebook className="w-5 h-5" />
              </button>
              <button className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-pink-600 transition-colors">
                <FaInstagram className="w-5 h-5" />
              </button>
              <button className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors">
                <FaLinkedin className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
          <p>© 2026 ClínicaPrototype. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
