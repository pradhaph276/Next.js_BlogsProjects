import connectMongo from "../../../../utils/connectMongo";
import PostModel from '../../../../models/postModel';

export async function GET(req, {params}) {
    const { id } = await params;
    
    try {
        await connectMongo();
        const postData = await PostModel.findById(id);
        return Response.json(postData);
    } catch (error) {
        return Response.json({message: error.message })
    }
   
}