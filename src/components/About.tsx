import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="sobre" className="py-24 bg-gradient-to-b from-white to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl sm:text-5xl text-gray-900 mb-6">
              Sobre a ClínicaPrototype
            </h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Há mais de 15 anos cuidando da saúde e bem-estar de milhares de pacientes com dedicação, profissionalismo e tecnologia de ponta.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Nossa equipe multidisciplinar é composta por profissionais altamente qualificados, comprometidos em oferecer um atendimento humanizado e personalizado para cada paciente.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
                alt="Instalações modernas da clínica"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-xl">
              <p className="text-4xl text-blue-600 mb-1">15+</p>
              <p className="text-gray-600">Anos de experiência</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
