"use client";

import Form from "@/component/TaskApp/TaskForm";
import TaskList from "@/component/TaskApp/TaskList";
import { useState } from "react";

import { Task } from "@/types/task";

export default function Page() { 
    const [tasks, setTasks] = useState<Task[]>([]);

    function addTask(title: string) {
      const newTask: Task = {
        id: Date.now(),
        title: title,
        completed: false,
      };

      setTasks([...tasks, newTask]);
    }

    function onChangeTask(id: number) { 
        const newTasks = tasks.map((task) => {
            if (task.id === id) {
                return {
                    ...task,
                    completed: true,
                };
            }

            return task;
        });

        setTasks(newTasks);
    }
    return (
      <>
        <Form onAddTask={addTask} tasks={tasks} />
            <TaskList tasks={tasks} onChangeTask={onChangeTask} />
      </>
    );
}