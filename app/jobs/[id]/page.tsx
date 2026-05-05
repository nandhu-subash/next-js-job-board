async function getData(id: number) {
  const res = await fetch(`http://localhost:3000/api/tasks/${id}`, {
    cache: "no-store"
  });
  return res.json();
}
export default async function JobPage({ params }: { params: { id: number } }) {
  const { id } = await params
  const data = await getData(id);
  return (
    <div> {data.title || data.message} </div>)
}