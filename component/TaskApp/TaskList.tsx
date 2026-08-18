import { Task } from "@/types/task";

type props = {
    tasks: Task[]
    onChangeTask: (id: number) => void;
}

export default function TaskList({ tasks, onChangeTask }: props) {

    function HandleClick(id: number) { 
        onChangeTask(id);
    }
  return (
    <section>
      <h2>タスク一覧</h2>
      {tasks.map((task) => (
        <ul key={task.id}>
          <li>{task.id}</li>
          <li>{task.title}</li>
              <li>{task.completed ? "完了" : "未完了"}</li>
              <button onClick={() => HandleClick(task.id)}>完了</button>
        </ul>
      ))}
    </section>
  );
}