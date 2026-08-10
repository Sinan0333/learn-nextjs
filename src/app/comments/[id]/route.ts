import { comments } from "../data";

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id } = await params;

  const comment = comments.find((c) => c.id === parseInt(id));

  return Response.json(comment);
}

export async function PATCH (req: Request, {params}: {params: Promise <{id:string}>}) {
    const {id}  = await params;
    const reqData = await req.json();

    const index = comments.findIndex(c=> c.id === parseInt(id));

    comments[index].comment = reqData.comment;

    return  Response.json(comments[index]);   
}

export async function DELETE (_req: Request, {params} : {params: Promise <{id:string}>}){
    const {id} = await params;
    const index = comments.findIndex(c => c.id = parseInt(id));
    const deletedComment = comments[index];
    comments.splice(index, 1);

    return Response.json(deletedComment);
}