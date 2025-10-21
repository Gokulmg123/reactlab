import React, { useState, useContext, useEffect } from "react";
import { TaskContext } from "./TaskContext";
import "./home.css";

function NewTaskForm({ editTask, closeForm }) {
  const { addTask, tasks, setTasks } = useContext(TaskContext);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    if (editTask) {
      setTitle(editTask.title);
      setDescription(editTask.description);
    }
  }, [editTask]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (title.trim() === "") return;
    if (editTask) {
      setTasks(
        tasks.map((t) =>
          t.id === editTask.id ? { ...t, title, description } : t
        )
      );
    } else {
      addTask(title, description);
    }
    closeForm();
  };

  return (
    <div className="overlay">
      <div className="form-box">
        <h3>{editTask ? "Edit Task" : "Add New Task"}</h3>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          <textarea
            placeholder="Task details"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
          <div className="form-buttons">
            <button type="submit">Save</button>
            <button type="button" onClick={closeForm}>Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default NewTaskForm;
