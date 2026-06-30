interface Props {
  params: Promise<{
    productId: string;
  }>;
}

export default async function ProductDetails({ params }: Props) {
  const { productId } = await params;
  return <h1>Product Details for Product ID: {productId}</h1>;
}
