import TaskCard from "./TaskCard";
import { useDroppable } from "@dnd-kit/core";

export default function TaskColumn({title, tasks, updateTaskStatus, deleteTask, editTask}) {
    const { setNodeRef } = useDroppable({
        id: title,
    });
    return <>
        <div ref={setNodeRef} className="border p-4 rounded">
            <h2 className="text-2xl text-blue-500 font-bold mb-2">{title ? title.charAt(0).toUpperCase() + title.slice(1) : ""}</h2>
            {tasks.length === 0 ? (
                <p className="text-gray-500">No tasks here</p>
            ) : (
                tasks.map((task, index) => (
                    <TaskCard key={task.id} task={task} index={index} updateTaskStatus={updateTaskStatus} deleteTask={deleteTask} editTask={editTask} />
                ))
            )}
        </div>
    </>;
}