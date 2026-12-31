"use client"

import { useState } from "react"

function CreateBlog() {
    const [title, setTitle] = useState("")
    const [describtion, setDescription] = useState("")

    const handleCreateArticle = () => {

        fetch("http://localhost:3001/article", {
            method: "POST",
            body: JSON.stringify(
                {
                    "id": Math.floor(Math.random()*1000),
                    "title": title,
                    "description": describtion
                }

            )
        })
    }


    return (
        <div className="bg-slate-300 py-24 flex flex-col px-8"  >
            <label >title</label>
            <input onChange={(e) => { setTitle(e.target.value) }} value={title} className="bg-stone-200" />
            <label >description</label>
            <input onChange={(e) => { setDescription(e.target.value) }} value={describtion} className="bg-stone-200" />
            <button onClick={handleCreateArticle} >submit</button>
        </div>
    )
}

export default CreateBlog