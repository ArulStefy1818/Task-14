import React,{useState,useRef} from 'react'

export default function TodoList() {
    const [task, setTask] = useState("");
  const [taskList, setTaskList] = useState([]);

  const inputRef = useRef();

  const addTask = () => {
    if (task.trim() === "") {
      alert("Please enter a task");
      return;
    }

    setTaskList([...taskList, task]);
    setTask("");
    inputRef.current.focus();
  };

  const deleteTask = (index) => {
    const updatedList = taskList.filter((_, i) => i !== index);
    setTaskList(updatedList);
  };

  return (
    <div className="container">
      <h2>Todo List</h2>

      <div className="input-section">
        <input
          ref={inputRef}
          type="text"
          placeholder="Enter task..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />
        <button onClick={addTask}>Add</button>
      </div>

      <table>
        <thead>
          <tr>
            <th>S.No</th>
            <th>Task Name</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {taskList.map((item, index) => (
            <tr key={index}>
              <td>{index + 1}</td>
              <td>{item}</td>
              <td>
                <button
                  className="delete-btn"
                  onClick={() => deleteTask(index)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}

          {taskList.length === 0 && (
            <tr>
              <td colSpan="3">No Tasks Added</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}
