import { useState } from "react";
import { useDraggable } from "@dnd-kit/core";

export default function TaskCard({task, index, updateTaskStatus, deleteTask, editTask}){
    const [isEditing, setIsEditing] = useState(false);
    const [newTitle, setNewTitle] = useState(task.title);
    const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
        id: task.id,
    });
    const style = {
        transform: transform
            ? `translate(${transform.x}px, ${transform.y}px)`
            : undefined,
        opacity: isDragging ? 0.9 : 1,
    }; 
    return<>
        <div ref={setNodeRef} {...attributes} style={style} 
        className="p-2 border rounded bg-gray-900 m-2 shadow-lg shadow-white/30">
            {isEditing ? <div>
                <input type="text" value={newTitle} onChange={(e)=> setNewTitle(e.target.value)} />
                <button className="bg-green-600 text-xs px-4 py-1 mx-2 rounded hover:cursor-pointer" 
                onClick={()=> {
                    editTask(task.id, newTitle)
                    setIsEditing(false);
                }}>Save</button>
            </div> 
                : <p {...listeners} className={`mb-3 cursor-grab active:cursor-grabbing ${isDragging ? "cursor-grabbing" : ""}`}>{index + 1}. {task.title} <span className="text-xs text-gray-500">-{task.status}</span> </p>
            }
            <div className="grid grid-cols-2 gap-2 mt-2">
                {task.status === "todo" && (
                    <button className="bg-blue-500 text-xs px-4 py-1 rounded hover:cursor-pointer" onClick={()=> updateTaskStatus(task.id, "doing")}>Move to Doing</button>
                )}
                {task.status === "doing" && (
                    <>
                    <button className="bg-blue-500 text-xs px-4 py-1 rounded hover:cursor-pointer" onClick={()=> updateTaskStatus(task.id, "done")}>Move to Done</button>
                    <button className="bg-blue-500 text-xs px-4 py-1 rounded hover:cursor-pointer" onClick={()=> updateTaskStatus(task.id, "todo")}>Back to Todo</button>
                    </>
                )}
                {task.status === "done" && (
                    <button className="bg-blue-500 text-xs px-4 py-1 rounded hover:cursor-pointer" onClick={()=> updateTaskStatus(task.id, "doing")}>Back to Doing</button>
                )}
            </div>
            <div className="grid grid-cols-2 gap-2 mt-2">
                <button className="bg-blue-500 rounded text-xs px-4 py-1 hover:cursor-pointer" onClick={()=> setIsEditing(true)}>Edit</button>
                <button className="bg-red-500 rounded text-xs px-4 py-1 hover:cursor-pointer" onClick={()=> deleteTask(task.id)}>Delete</button>
            </div>

        </div>
    </>;
}