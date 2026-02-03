import { NextResponse } from "next/server";


let todos: string[] = [];


export async function GET() {
  return NextResponse.json(todos);
}


export async function POST(request: Request) {
  const { text } = await request.json();

  if (!text || !text.trim()) {
    return NextResponse.json(
      { error: "Todo text is required" },
      { status: 400 }
    );
  }

  todos.push(text);
  return NextResponse.json({ success: true });
}


export async function DELETE(request: Request) {
  const { index } = await request.json();

  if (index === undefined) {
    return NextResponse.json(
      { error: "Index is required" },
      { status: 400 }
    );
  }

  todos.splice(index, 1);
  return NextResponse.json({ success: true });
}
