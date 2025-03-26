import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { BsQuestion } from "react-icons/bs";


const SupportChat = () => {
  const [isChatOpen, setIsChatOpen] = useState(false);

  const toggleChat = () => {
    setIsChatOpen((prev) => !prev);
  };

  return (
    <>
      <motion.div
        className="fixed sm:bottom-8 sm:right-8 bottom-4 right-4 z-50"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 20 }}
      >
        <button
          aria-label="Открыть чат с тех. поддержкой"
          onClick={toggleChat}
          className="bg-primary text-white rounded-xl w-14 h-14 flex items-center justify-center shadow-lg hover:bg-primary-dark transition-colors"
        >
          <BsQuestion size={30}/>
        </button>
      </motion.div>
      <AnimatePresence>
        {isChatOpen && (
          <motion.div
            className="fixed sm:bottom-24 sm:right-8 right-0 bottom-0 z-50 bg-background dark:bg-subbackground w-80 rounded-lg shadow-lg overflow-hidden"
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 100 }}
            transition={{ duration: 0.3 }}
          >
            <div className="p-4 border-b border-gray-200 dark:border-gray-700">
              <h3 className="text-lg font-bold">Чат с техподдержкой</h3>
            </div>
            <div className="p-4 h-64 overflow-y-auto">
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Здесь будет ваш диалог с техподдержкой...
              </p>
            </div>
            <div className="p-4 border-t border-gray-200 dark:border-gray-700">
              <input
                type="text"
                placeholder="Введите сообщение..."
                className="w-full p-2 bg-subbackground dark:bg-background rounded-md focus:outline-none"
              />
            </div>
            <button
              aria-label="Закрыть чат с тех. поддержкой"
              onClick={() => setIsChatOpen(false)}
              className="absolute top-4 right-4 text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
            >
              ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default SupportChat;
