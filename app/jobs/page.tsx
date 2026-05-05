import ListItem from "../components/list";

const getData = async () => {
  const res = await fetch("http://localhost:3000/api/tasks", {
    cache: "no-store",
    next: { revalidate: 5 }
  });
  return res.json();
}

type Job = {
  id: number;
  title: string;
  description: string;
}
export default async function JobPage() {
  const data = await getData();
  return (
    <div>
      {data.map((job: Job) => (
        <div key={job.id} className="job-list" >
          <ListItem job={job} />
        </div>
      ))} </div>)
}