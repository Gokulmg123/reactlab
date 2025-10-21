import React, { useContext, useState } from "react";
import { TaskContext } from "./TaskContext";
import NewTaskForm from "./NewTaskForm";
import "./home.css";
import { FiEdit, FiTrash2 } from "react-icons/fi";
import { DotLottieReact } from '@lottiefiles/dotlottie-react';

function TaskList() {
  const { tasks, deleteTask, toggleTask } = useContext(TaskContext);
  const [editingTask, setEditingTask] = useState(null);

  const handleEdit = (task) => {
    setEditingTask(task);
  };

  const closeEditForm = () => {
    setEditingTask(null);
  };

  return (
    <div className="task-list">
      {tasks.length === 0 && (
        <div className="no-tasks">
          <DotLottieReact
            src="https://lottie.host/9048fb7e-2931-4093-887b-181f88787c04/xd638KzYiQ.lottie"
            loop
            autoplay
            style={{ width: 200, height: 200 }}
          />
          <p>No tasks added yet.</p>
        </div>
      )}
      {tasks.map((task) => (
        <div key={task.id} className={`task-item ${task.completed ? "completed" : ""}`}>
          <div className="task-left">
            <input
              type="checkbox"
              checked={task.completed}
              onChange={() => toggleTask(task.id)}
            />
            <div className="task-content">
              <h3 className="task-title">{task.title}</h3>
              <p className="task-desc">{task.description}</p>
            </div>
          </div>
          <div className="task-actions">
            <FiEdit className="edit-icon" onClick={() => handleEdit(task)} />
            <FiTrash2 className="delete-icon" onClick={() => deleteTask(task.id)} />
          </div>
        </div>
      ))}
      {editingTask && <NewTaskForm editTask={editingTask} closeForm={closeEditForm} />}
    </div>
  );
}

export default TaskList;
