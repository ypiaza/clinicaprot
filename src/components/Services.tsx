import { motion } from 'motion/react';
import { FaStethoscope, FaHeart, FaShieldAlt } from 'react-icons/fa';
import { HiSparkles } from 'react-icons/hi';

export default function Services() {
  const services = [
    {
      icon: FaStethoscope,
      title: "Clínico Geral",
      description: "Atendimento completo para toda a família com foco em prevenção e cuidado."
    },
    {
      icon: HiSparkles,
      title: "Limpeza e Profilaxia",
      description: "Procedimentos de higiene bucal para manter seu sorriso sempre saudável."
    },
    {
      icon: FaHeart,
      title: "Ortodontia",
      description: "Correção e alinhamento dental com as técnicas mais modernas."
    },
    {
      icon: FaShieldAlt,
      title: "Odontologia Estética",
      description: "Transforme seu sorriso com procedimentos estéticos avançados."
    }
  ];

  return (
    <section id="servicos" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl sm:text-5xl text-gray-900 mb-4">
            Nossos Serviços
          </h2>
          <p className="text-lg text-gray-600">
            Cuidado completo para sua saúde e bem-estar
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              className="group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
            >
              <div className="bg-gradient-to-br from-blue-50 to-cyan-50 p-8 rounded-2xl h-full transition-shadow hover:shadow-xl">
                <div className="w-14 h-14 bg-blue-600 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <service.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-xl text-gray-900 mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
