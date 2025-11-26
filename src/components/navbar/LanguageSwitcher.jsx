import { useState } from "react";
import { FaGlobeAmericas } from "react-icons/fa";
import { motion } from "framer-motion";

export default function LanguageSwitcher() {
  const [language, setLanguage] = useState("English");

  const languages = ["English", "Bangla", "Spanish", "Hindi", "Arabic"];

  return (
    <div className="flex justify-end w-full p-4">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="flex items-center gap-2 border border-gray-300 rounded-lg px-3 py-2 bg-white/60 backdrop-blur-md shadow-md"
      >
        <FaGlobeAmericas className="text-gray-700 text-lg" />
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className="bg-transparent focus:outline-none cursor-pointer text-gray-800"
        >
          {languages.map((lang) => (
            <option className="text-gray-800" key={lang} value={lang}>
              {lang}
            </option>
          ))}
        </select>
      </motion.div>
    </div>
  );
}
