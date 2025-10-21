import React from "react";
import TaskList from "./TaskList";
import NewTaskForm from "./NewTaskForm";
import NewTask from "./Newtask";

function Home() {
  return (
    <div className="home-container">
      <TaskList />
      <NewTask />
    </div>
  );
}

export default Home;
