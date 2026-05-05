"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

const ListItem = ({ job }: { job: { id: number; title: string } }) => {
    const router = useRouter();
    const [loading, setLoading] = useState(false);

    const onDelete = async (id: number) => {
        if (!confirm('Delete this item?')) return;
        try {
            setLoading(true);
            const res = await fetch(`/api/tasks/${id}`, {
                method: "DELETE",
            });
            if (res.ok) {
                router.refresh();
            } else {
                console.error('Delete failed');
            }
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const onAdd = async (id: number) => {

  try {
    const res = await fetch('/api/tasks', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ title: 'New Task', description: 'desc' })
    });
    if (res.ok) {
      router.refresh();
    } else {
      console.error("Failed to add task");
    }
  } catch (err) {
    console.error(err);
  }
    }
        return (
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <Link href={`/jobs/${job.id}`}>
                    <h2>{job.title}</h2>
                </Link>
                <button onClick={() => onDelete(job.id)} disabled={loading}>
                    {loading ? 'Deleting…' : 'Delete'}
                </button>
                <button onClick={() => onAdd(job.id)} disabled={loading}>
                    Add
                </button>
            </div>
        );
    };

    export default ListItem;