import { NextRequest } from "next/server";
import { comments } from "./data";
import { headers,cookies } from "next/headers";

export async function GET(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams;
  const query = searchParams.get("query");

  const headersList = await headers()
  console.log("Headers:", headersList.get("user-agent"));

  const cookiesList = await cookies()
  cookiesList.set("theme","dark");
  console.log("Cookies:", cookiesList.get("theme")?.value);

  const filteredComments = comments.filter((c) =>
    c.comment.includes(query || ""),
  );

  return Response.json(filteredComments);
}

export async function POST(req: Request) {
  const comment = await req.json();
  const newComment = {
    id: comments.length + 1,
    name: `User ${comments.length + 1}`,
    comment: comment.comment,
  };
  comments.push(newComment);

  return new Response(JSON.stringify(newComment), {
    headers: {
      "Content-Type": "application/json",
    },
    status: 201,
  });
}
