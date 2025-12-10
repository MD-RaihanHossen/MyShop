import { motion } from "framer-motion";
import { FaChild, FaTshirt } from "react-icons/fa";
import { 
  FiShoppingBag, 
  FiSmile, 
  FiHeart, 
  FiZap 
} from "react-icons/fi";

const CategoryNav = () => {
  const categories = [
    { name: "Baby Products Zone", icon: <FiSmile /> },
    { name: "Children - Clothes Zone", icon: <FaChild /> },
    { name: "Men - Clothes", icon: <FaTshirt /> },
    { name: "Women - Clothes", icon: <FiHeart /> },
    { name: "Men - Shoes & Sneakers", icon: <FiZap /> },
    { name: "Women - Shoes & Sneakers", icon: <FiShoppingBag /> },
  ];

  return (
    <div className="container px-4 mx-auto">
      <div className="hidden py-6 lg:flex items-center justify-between gap-5 overflow-x-auto">

        {categories.map((cat, index) => (
          <motion.div
            key={index}
            whileHover={{ scale: 1.05, x: 3 }}
            transition={{ type: "spring", stiffness: 200, damping: 15 }}
            className="flex items-center gap-2 cursor-pointer whitespace-nowrap transition-colors duration-300 hover:text-[#2196F3]"
          >
            <motion.span 
              whileHover={{ rotate: -8, color: "#4DA6E6" }} 
              transition={{ type: "spring", stiffness: 150 }}
              className="text-xl text-[#222222]"
            >
              {cat.icon}
            </motion.span>

            <span className="font-semibold text-sm text-[#222222]">
              {cat.name}
            </span>
          </motion.div>
        ))}

      </div>
    </div>
  );
};

export default CategoryNav;
