export default async function Profile() {
  await new Promise((resolve) => setTimeout(resolve, 5000));
  return <h1>Profile Page</h1>;
}
