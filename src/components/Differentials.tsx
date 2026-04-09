import { motion } from 'motion/react';
import { HiUserGroup } from 'react-icons/hi';
import { BsCalendar2Check, BsAward } from 'react-icons/bs';

export default function Differentials() {
  const differentials = [
    {
      icon: HiUserGroup,
      title: "Atendimento Humanizado",
      description: "Cuidado personalizado focado no seu bem-estar"
    },
    {
      icon: BsAward,
      title: "Equipamentos Modernos",
      description: "Tecnologia de ponta para os melhores resultados"
    },
    {
      icon: BsCalendar2Check,
      title: "Facilidade de Agendamento",
      description: "Agende pelo WhatsApp com praticidade"
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl sm:text-5xl text-gray-900 mb-4">
            Por que escolher a ClínicaVida
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {differentials.map((item, index) => (
            <motion.div
              key={index}
              className="text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <item.icon className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl text-gray-900 mb-3">
                {item.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
