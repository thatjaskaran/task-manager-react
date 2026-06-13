import { useState } from "react";

export default function TaskForm({addTask}){
    const [title, setTitle] = useState("");
    const handleSubmit = (e)=>{
        e.preventDefault();

        if(!title.trim()) return;
        const newTask = {
            id:Date.now(),
            title:title,
            status:"todo",
        };
        addTask(newTask);
        setTitle("");
    };
    return<>
        <form onSubmit={handleSubmit} className="p-4">
            <input type="text" 
            value={title} 
            placeholder="Text here.." 
            onChange={(e)=>setTitle(e.target.value)}
            className="border p-1 m-4"
            />
            <button className="bg-blue-500 text-white px-4 py-1 m-4" type="submit">Add</button>
        </form>
    </>;
}