import React, { useState } from "react";
import NewTaskForm from "./NewTaskForm";
import "./home.css";

function NewTask() {
  const [showForm, setShowForm] = useState(false);

  const handleAddClick = () => setShowForm(true);
  const handleCloseForm = () => setShowForm(false);

  return (
    <>
      
      <button className="fab" onClick={handleAddClick}>
        +
      </button>

      
      {showForm && <NewTaskForm closeForm={handleCloseForm} />}
    </>
  );
}

export default NewTask;
