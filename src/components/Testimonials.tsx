import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { IoChevronBack, IoChevronForward } from 'react-icons/io5';

export default function Testimonials() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const testimonials = [
    {
      name: "Maria Silva",
      text: "Atendimento excepcional! A equipe é muito atenciosa e o ambiente é acolhedor. Recomendo!",
      role: "Paciente há 3 anos"
    },
    {
      name: "João Santos",
      text: "Profissionais qualificados e equipamentos modernos. Minha família toda é atendida aqui.",
      role: "Paciente há 5 anos"
    },
    {
      name: "Ana Costa",
      text: "Finalmente encontrei uma clínica onde me sinto segura. Tratamento humanizado de verdade.",
      role: "Paciente há 2 anos"
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  return (
    <section id="depoimentos" className="py-24 bg-gradient-to-b from-white to-blue-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl sm:text-5xl text-gray-900 mb-4">
            O que dizem nossos pacientes
          </h2>
          <p className="text-lg text-gray-600">
            Avaliações reais de quem confia na ClínicaVida
          </p>
        </motion.div>

        <div className="relative">
          <motion.div
            key={currentTestimonial}
            className="bg-white p-10 rounded-2xl shadow-xl"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-full flex items-center justify-center text-white text-2xl">
                {testimonials[currentTestimonial].name.charAt(0)}
              </div>
              <div>
                <p className="text-xl text-gray-900">
                  {testimonials[currentTestimonial].name}
                </p>
                <p className="text-gray-500">
                  {testimonials[currentTestimonial].role}
                </p>
              </div>
            </div>
            <p className="text-lg text-gray-700 leading-relaxed">
              "{testimonials[currentTestimonial].text}"
            </p>
          </motion.div>

          <div className="flex justify-center items-center gap-4 mt-8">
            <button
              onClick={() => setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)}
              className="p-2 rounded-full bg-white shadow-lg hover:bg-blue-50 transition-colors"
            >
              <IoChevronBack className="w-6 h-6 text-blue-600" />
            </button>

            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentTestimonial ? 'bg-blue-600 w-8' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={() => setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)}
              className="p-2 rounded-full bg-white shadow-lg hover:bg-blue-50 transition-colors"
            >
              <IoChevronForward className="w-6 h-6 text-blue-600" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
