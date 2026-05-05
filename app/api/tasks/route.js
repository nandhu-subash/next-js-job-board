import { NextResponse } from "next/server"
export const tasks = [
    {
        id: 1,
        title: "Task 1",
        description: "This is the first task",
    },
    {
        id: 2,
        title: "Task 2",
        description: "This is the second task",
    },
    {
        id: 3,
        title: "Task 3",
        description: "This is the third task",
    },
    {
        id: 4,
        title: "Task 4",
        description: "This is the fourth task",
    },
    {
        id: 5,
        title: "Task 5",
        description: "This is the fifth task",
    },
    {
        id: 6,
        title: "Task 6",
        description: "This is the sixth task",
    }
]

export async function GET() {
    return NextResponse.json(tasks); 
}

export async function POST(req) {
    const { title, description } = await req.json();
    const newTask = {
        id: tasks.length + 1,
        title,
        description,
    };
    tasks.push(newTask);
    return NextResponse.json(newTask, { status: 201 });
}