"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

type Post = {
  _id: string;
  title: string;
  description: string;
  short_description: string;
  image: string;
};

export default function Home() {
   const [posts, setPosts] = useState<Post[]>([]);

   const [search,setSearch]=useState(false)

   const inputRef=useRef("")

     useEffect(() => {

      console.log("api data",process.env.NEXT_PUBLIC_API_URL)
    fetch(process.env.NEXT_PUBLIC_API_URL+"/api/post/")
      .then((res) => res.json())
      .then((data) => {
        setPosts(data);
      
      })
      .catch((err) => {
        console.error("Error fetching posts:", err);
       
      });
  }, []);


  const SearchPost=()=>{
    setSearch(true);

    setTimeout(() => {
      fetch(process.env.NEXT_PUBLIC_API_URL+'/api/post?q='+inputRef.current.value)
    .then((res) => res.json())
      .then((data) => {
        setPosts(data);
      })
      .finally(()=>setSearch(false))
    }, 3000);

    
  }


  return (
    <>
        <main className="container mx-auto px-4 py-6">
        <h2 className="text-4xl font-bold mb-4">Welcome to Our Blog</h2>
        <p>Here you can the latest articles.</p>
    </main>

     <div className="flex justify-end px-4">
        <input ref={inputRef} type="text" className="px-4 py-2 border border-gray-300 rounded-md" placeholder="Search..." />
        <button onClick={SearchPost} disabled={search} className="px-4 py-2 bg-blue-500 text-white rounded-md ml-4">{search ?"...":"Search"}</button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 cursor-pointer">
         {posts.map((post) => (
          <Link key={post._id} href={"/post/"+ post._id}>
        <div key={post._id} style={{ border: "1px solid gray", padding: 10, margin: 10 }}>
           {post.image && <img src={post.image} width="200" />}
          <h3 className="font-bold">{post.title}</h3>
          <p>{post.short_description}</p>
         
        </div>
        </Link>
      ))}

      {!posts.length > 0 && inputRef.current.value && <p>No post avilable on this query:<b>{inputRef.current.value}</b></p>}
   
       
    </div>
    </>
  );
}
