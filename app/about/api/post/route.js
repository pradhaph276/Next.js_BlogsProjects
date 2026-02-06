import postModel from "../../../../models/postModel";
import connectMongo from "../../../../utils/connectMongo";

export async function GET() {
    try {
        await connectMongo();
        const postData = await postModel.find({});
        
        // Return a 200 status with the data
        return Response.json(postData, { status: 200 });
    } catch (error) {
        // Return a 500 status for server errors
        return Response.json({ message: error.message }, { status: 500 });
    }
}