import React from "react";
import Home from "./pages/home";
import Navbar from "./pages/navbar";

import { TaskProvider } from "./pages/TaskContext";

function App() {
  return (
    <TaskProvider>
      <Navbar/>
      <Home />
    </TaskProvider>
  );
}

export default App;
