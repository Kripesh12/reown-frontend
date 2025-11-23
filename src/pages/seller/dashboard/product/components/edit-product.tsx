// import { useParams } from "react-router-dom";
// import { useGetProductById } from "@/hooks/api"; // You need this API hook
// import ProductForm from "@/components/product-form"; // Reusable form
// import ListNewProductPage from "./list-new-product";

// const EditProductPage = () => {
//   const { id } = useParams<{ id: string }>();

//   const { data: product, isLoading } = useGetProductById(id!);

//   if (isLoading) return <p>Loading...</p>;
//   if (!product) return <p>Product not found</p>;

//   return <ListNewProductPage mode="edit" product={product} />;
// };

// export default EditProductPage;
