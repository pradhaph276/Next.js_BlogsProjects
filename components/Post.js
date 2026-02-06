"use client"

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Image from "next/image";

export default function Post(){
    const params = useParams(); 
    const id=params.id;
    const[post,setPost]=useState(null);

    useEffect(()=>{
          fetch(process.env.NEXT_PUBLIC_API_URL+"/api/postdetails/"+id)
          .then(res=>res.json())
          .then(data=>setPost(data))
    },[ id])



    return    (

   <>

    {
        post &&  <main className="container mx-auto px-4 py-6">
      <h2 className="text-4xl font-bold mb-4">{post.title}</h2>

      <p className="text-gray-500">
        Published on {post.created_at_formatted}
      </p>

      <Image
        src={post.image || "https://picsum.photos/200"}
        width={400}
        height={250}
        alt="Post Image"
        className="my-4"
      />

      <p>{post.description}</p>
    </main>
    }
    
    </>

    )

 
    
   
}