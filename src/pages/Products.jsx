import { useQuery } from "@tanstack/react-query";
import axiosInstance from "../hooks/useAxiosInstance"; // <-- rename for clarity
import ProductCard from "./ProductCard";

const Products = () => {

  const { data, isLoading, error } = useQuery({
    queryKey: ["products"],
    queryFn: async () => {
      const res = await axiosInstance.get("/products"); // <-- no function call
      return res.data;
    },
  });

  console.log(data)

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Failed to load products!</p>;

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10">
      {data?.map((item) => (
        <ProductCard key={item._id} product={item} />
      ))}
    </div>
  );
};

export default Products;
