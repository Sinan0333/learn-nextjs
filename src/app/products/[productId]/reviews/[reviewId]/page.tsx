import { notFound } from "next/navigation";

interface Props {
  params: Promise<{
    productId: string;
    reviewId: string;
  }>;
}

export default async function ProductReview({ params }: Props) {
  const { productId, reviewId } = await params;

  if (parseInt(reviewId) > 100) notFound();

  return (
    <h1>
      Review Details for Product ID: {productId}, Review ID: {reviewId}
    </h1>
  );
}
