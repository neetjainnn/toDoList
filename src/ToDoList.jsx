import React, { useState } from "react";

function ToDoList() {
  const [tasks, setTasks] = useState(["neet", "jain", "best"]);
  const [newTask, setNewTask] = useState("");

  function handleChangeTask(e) {
    setNewTask(e.target.value);
  }

  function addTask() {
    if (newTask.trim() === "") return; // prevent empty tasks
    setTasks((prevTasks) => [...prevTasks, newTask]);
    setNewTask("");
  }

  function deleteTask(index) {
    setTasks((prevTasks) => prevTasks.filter((_, i) => i !== index));
  }

  function moveUp(index) {
    if (index > 0) {
      const updatedTasks = [...tasks];
      [updatedTasks[index - 1], updatedTasks[index]] = [
        updatedTasks[index],
        updatedTasks[index - 1],
      ];
      setTasks(updatedTasks);
    }
  }

  function moveDown(index) {
    if (index < tasks.length - 1) {
      const updatedTasks = [...tasks];
      [updatedTasks[index + 1], updatedTasks[index]] = [
        updatedTasks[index],
        updatedTasks[index + 1],
      ];
      setTasks(updatedTasks);
    }
  }

  return (
    <div>
      <div className="input-container">
        <input
          type="text"
          className="input"
          placeholder="Enter your task..."
          value={newTask}
          onChange={handleChangeTask}
        />
        <button className="add-task-button" onClick={addTask}>
          Add
        </button>
      </div>

      <div>
        {tasks.map((task, index) => (
          <div key={index}>
            <span>{task}</span>
            <button onClick={() => deleteTask(index)}>DEL</button>
            <button onClick={() => moveUp(index)}>UP</button>
            <button onClick={() => moveDown(index)}>DOWN</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ToDoList;
