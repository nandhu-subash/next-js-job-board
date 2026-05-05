import { NextResponse } from 'next/server';
import { tasks } from '../route';

export async function GET(req, { params }) {
  const { id } = await params;
  const job = tasks.find((j) => j.id === Number(id));
debugger;
  if (!job) {
    return NextResponse.json({ message: 'Not found' }, { status: 404 });
  }

  return NextResponse.json(job);
}

export async function DELETE(req, { params }) {
  const { id } = await params;
  const index = tasks.findIndex((j) => j.id === Number(id));
  if (index === -1) {
    return NextResponse.json({ message: 'Not found' }, { status: 404 });
  }
  tasks.splice(index, 1);

  return NextResponse.json({ success: true });
}