import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const ProductCard = ({ product }) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* CARD */}
      <motion.div 
        className="rounded-xl shadow-md relative group overflow-hidden bg-white cursor-pointer"
        whileHover={{ scale: 1.03, boxShadow: "0px 10px 20px rgba(0,0,0,0.2)" }}
        transition={{ duration: 0.3 }}
      >
        {/* IMAGE */}
        <div className="relative w-full h-52 overflow-hidden rounded-t-xl">
          <motion.img 
            src={product.image} 
            alt={product.title} 
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.5 }}
          />

          {/* Hover Overlay */}
          <motion.div 
            className="absolute inset-0 bg-[#4DA6E6]/30 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-300"
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
          >
            <button 
              onClick={() => setOpen(true)}
              className="bg-[#2196F3] hover:bg-[#1976D2] text-white font-semibold px-4 py-2 rounded-lg shadow-md"
            >
              More Details
            </button>
          </motion.div>
        </div>

        {/* PRODUCT INFO */}
        <div className="p-3 space-y-1">
          <motion.h3
            className="font-bold text-sm text-[#4DA6E6] line-clamp-1"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            {product.title}
          </motion.h3>

          <motion.p
            className="text-[#222222] text-xs line-clamp-2"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            {product.description}
          </motion.p>

          <p className="text-[11px] font-medium px-2 py-0.5 rounded-md inline-block"
             style={{ backgroundColor: "#76D7C4", color: "#222" }}>
            {product.category_Name}
          </p>

          <div className="flex justify-between items-center pt-2">
            <span className="text-lg font-bold" style={{ color:"#4DA6E6" }}>
              ৳ {product.price}
            </span>

            <button className="bg-[#2196F3] hover:bg-[#1976D2] text-white text-sm px-3 py-1.5 rounded">
              Buy
            </button>
          </div>
        </div>
      </motion.div>

      {/* MODAL */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-white p-5 rounded-2xl shadow-xl w-80 text-center"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <motion.img 
                src={product.image} 
                alt="" 
                className="h-40 w-full object-cover rounded-xl"
                initial={{ scale: 0.9 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.3 }}
              />

              <h2 className="text-lg font-bold mt-3" style={{ color:"#4DA6E6" }}>
                {product.title}
              </h2>

              <p className="text-[#222222] mt-2 text-sm">{product.description}</p>

              <span className="text-sm mt-1 font-medium px-2 py-1 rounded-md inline-block"
                    style={{ background:"#76D7C4", color:"#222" }}>
                {product.category_Name}
              </span>

              <p className="text-xl font-bold mt-3" style={{ color:"#4DA6E6" }}>
                ৳ {product.price}
              </p>

              <button 
                onClick={() => setOpen(false)}
                className="mt-4 bg-[#2196F3] hover:bg-[#1976D2] text-white px-4 py-2 rounded-lg"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default ProductCard;
