interface Props {
  params: Promise<{ slug: string[] }>;
}

export default async function Docs({ params }: Props) {
  const { slug } = await params;
  return <h1>Docs for {slug.join("/ ")}</h1>;
}
