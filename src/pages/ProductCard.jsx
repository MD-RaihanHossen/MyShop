import { useState } from "react";

const ProductCard = ({ product }) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="rounded-xl shadow-md hover:shadow-xl duration-300 relative group overflow-hidden bg-white">

        {/* IMAGE */}
        <div className="relative w-full h-52 overflow-hidden rounded-t-xl">
          <img 
            src={product.image} 
            alt={product.title} 
            className="w-full h-full object-cover group-hover:scale-105 duration-500"
          />

          {/* Hover Overlay */}
          <div className="absolute inset-0 
                          bg-[#4DA6E6]/30 backdrop-blur-sm 
                          opacity-0 group-hover:opacity-100 
                          flex items-center justify-center 
                          transition duration-300">
            
            <button 
              onClick={() => setOpen(true)}
              className="bg-[#2196F3] hover:bg-[#1976D2] text-white font-semibold px-4 py-2 rounded-lg shadow-md"
            >
              More Details
            </button>
          </div>
        </div>

        {/* PRODUCT INFO */}
        <div className="p-3 space-y-1">
          <h3 className="font-bold text-sm text-[#4DA6E6] line-clamp-1">
            {product.title}
          </h3>

          <p className="text-[#222222] text-xs line-clamp-2">
            {product.description}
          </p>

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
      </div>

      {/* MODAL */}
      {open && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center">
          <div className="bg-white p-5 rounded-2xl shadow-xl w-80 text-center">

            <img src={product.image} alt="" className="h-40 w-full object-cover rounded-xl"/>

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
          </div>
        </div>
      )}
    </>
  );
};

export default ProductCard;
