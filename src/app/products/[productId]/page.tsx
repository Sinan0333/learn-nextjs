import { Metadata } from "next";

type Props = {
  params: Promise<{
    productId: string;
  }>;
};

export const generateMetadata = async ({
  params,
}: Props): Promise<Metadata> => {
  const { productId } = await params;
  return {
    title: `Product ${productId}`,
    description: `Product ${productId} Description`,
  };
};

export default async function ProductDetails({ params }: Props) {
  const { productId } = await params;
  return <h1>Product Details for Product ID: {productId}</h1>;
}
