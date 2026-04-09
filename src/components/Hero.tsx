import { motion, useScroll, useTransform } from 'motion/react';
import { BsCalendar2Check } from 'react-icons/bs';

export default function Hero() {
  const { scrollY } = useScroll();
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0]);
  const heroScale = useTransform(scrollY, [0, 300], [1, 0.95]);

  return (
    <section id="inicio" className="relative min-h-screen flex items-center overflow-hidden pt-20">
      <motion.div
        className="absolute inset-0 z-0"
        style={{ opacity: heroOpacity, scale: heroScale }}
      >
        <img
          src="https://images.unsplash.com/photo-1681939283343-513b83b13c78?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1920"
          alt="Profissional de saúde atendendo paciente"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 via-blue-800/70 to-transparent" />
      </motion.div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-2xl">
          <motion.h1
            className="text-5xl sm:text-6xl lg:text-7xl text-white mb-6 leading-tight"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Cuidando da sua saúde com excelência
          </motion.h1>
          <motion.p
            className="text-xl sm:text-2xl text-blue-50 mb-8 leading-relaxed"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            Atendimento médico e odontológico humanizado com equipamentos de última geração
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
          >
            <motion.button
              className="px-8 py-4 bg-white text-blue-600 rounded-full text-lg hover:bg-blue-50 transition-colors inline-flex items-center gap-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => window.open('https://wa.me/5511999999999', '_blank')}
            >
              <BsCalendar2Check className="w-5 h-5" />
              Agende sua consulta agora
            </motion.button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
