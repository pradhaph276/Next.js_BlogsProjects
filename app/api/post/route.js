import connectMongo from "../../../utils/connectMongo";
import Post from "../../../models/postModel";
import { NextResponse } from "next/server";

export async function GET(req) {

 const query = req.nextUrl.searchParams.get("q");

  // console.log('query',query);
  try {
    await connectMongo();

    let postData;
    if(query){
       postData = await Post.find({
        $or:
          [
            {title:new RegExp(query,'i')},
            {description:new RegExp(query,'i')}
          ]
      });

    }else{
    postData = await Post.find({});
    }
    return NextResponse.json(postData);
  } catch (error) {
    console.error("API ERROR:", error);
    return NextResponse.json(
      { message: error.message },
      { status: 500 }
    );
  }
}
