"use client";

import { useEffect, useState } from "react"

export default  function Users() {

 

    const [users, setUsers] = useState([]);

    const fetchuser = () => {
        fetch("https://jsonplaceholder.typicode.com/users")
            .then(res => res.json())
            .then(data => setUsers(data))
    }

    useEffect(() => {
       fetchuser();
    }, [])

    return <main className="container mx-auto px-4 py-6">
        <h2 className="text-4xl font-bold mb-4">User List</h2>

        {
            users.map((item) => (
                <ul  key={item.id}>
                    <li> {item.name}</li>
                </ul>
            ))
        }




    </main>

}

