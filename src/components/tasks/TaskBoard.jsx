import TaskColumn from "./TaskColumn";

export default function TaskBoard({tasks, updateTaskStatus, deleteTask, editTask}){
    return<>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 p-4">
            <TaskColumn 
                title="todo"
                tasks={tasks.filter(task => (task.status === "todo"))}
                updateTaskStatus={updateTaskStatus}
                deleteTask={deleteTask}
                editTask={editTask}
            />
            <TaskColumn 
                title="doing"
                tasks={tasks.filter(task => (task.status === "doing"))}
                updateTaskStatus={updateTaskStatus}
                deleteTask={deleteTask}
                editTask={editTask}
            />
            <TaskColumn 
                title="done"
                tasks={tasks.filter(task => (task.status === "done"))}
                updateTaskStatus={updateTaskStatus}
                deleteTask={deleteTask}
                editTask={editTask}
            />
        </div>
    </>;
}