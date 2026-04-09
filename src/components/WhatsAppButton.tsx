import { motion } from 'motion/react';
import { IoLogoWhatsapp } from 'react-icons/io5';

export default function WhatsAppButton() {
  return (
    <motion.button
      className="fixed bottom-6 right-6 w-16 h-16 bg-green-500 rounded-full flex items-center justify-center shadow-2xl z-50 hover:bg-green-600 transition-colors"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      animate={{
        scale: [1, 1.1, 1],
      }}
      transition={{
        duration: 2,
        repeat: Infinity,
        repeatType: "reverse"
      }}
      onClick={() => window.open('https://wa.me/5511999999999', '_blank')}
    >
      <IoLogoWhatsapp className="w-8 h-8 text-white" />
    </motion.button>
  );
}
