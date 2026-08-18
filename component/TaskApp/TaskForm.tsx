import { Task } from "@/types/task";
import { useState } from "react";

type props = {
    onAddTask: (title: string) => void;
    tasks: Task[];
} 

export default function Form({ onAddTask, tasks }: props ) { 
    const [message, setMessage] = useState("");

    function handleSubmit() {
        onAddTask(message);
        setMessage("");
    }

    return (
        <section>
            <input
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)} 
            />
            <button onClick={() => handleSubmit()}>追加</button>
            <p>登録されているタスク件数: {tasks.length}</p>
        </section>
    )
}

