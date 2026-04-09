import { motion } from 'motion/react';
import { IoCall, IoLocationSharp, IoTime } from 'react-icons/io5';

export default function Contact() {
  return (
    <section id="contato" className="py-24 bg-gradient-to-b from-white to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl sm:text-5xl text-gray-900 mb-4">
            Entre em Contato
          </h2>
          <p className="text-lg text-gray-600">
            Estamos prontos para atender você
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="flex gap-4">
              <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
                <IoCall className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl text-gray-900 mb-2">Telefone</h3>
                <p className="text-gray-600">(11) 99999-9999</p>
                <p className="text-gray-600">(11) 3333-3333</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
                <IoLocationSharp className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl text-gray-900 mb-2">Endereço</h3>
                <p className="text-gray-600">Av. Paulista, 1000 - Bela Vista</p>
                <p className="text-gray-600">São Paulo - SP, 01310-100</p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
                <IoTime className="w-6 h-6 text-white" />
              </div>
              <div>
                <h3 className="text-xl text-gray-900 mb-2">Horário de Funcionamento</h3>
                <p className="text-gray-600">Segunda a Sexta: 8h às 18h</p>
                <p className="text-gray-600">Sábado: 8h às 13h</p>
              </div>
            </div>

            <motion.button
              className="w-full px-8 py-4 bg-green-500 text-white rounded-full text-lg hover:bg-green-600 transition-colors inline-flex items-center justify-center gap-2"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => window.open('https://wa.me/5511999999999', '_blank')}
            >
              <IoCall className="w-5 h-5" />
              Agendar pelo WhatsApp
            </motion.button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="rounded-2xl overflow-hidden shadow-xl h-[400px]"
          >
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3657.1977984840326!2d-46.65573!3d-23.561414!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce59c8da0aa315%3A0xd59f9431f2c9776a!2sAv.%20Paulista%2C%201000%20-%20Bela%20Vista%2C%20S%C3%A3o%20Paulo%20-%20SP!5e0!3m2!1sen!2sbr!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              title="Localização da ClínicaVida"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
