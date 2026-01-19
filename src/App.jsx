import { useState } from "react"
import'./App.css'


function App() {
  // State for input
  const [inputValue, setInputValue] = useState("")

  // State for tasks
  const [tasks, setTasks] = useState([])

  // Add task
  const addTask = () => {
    if (inputValue.trim() === "") return
    setTasks([...tasks, inputValue])
    setInputValue("")
  }

  // Delete task
  const deleteTask = (indexToDelete) => {
    const newTasks = tasks.filter((_, index) => index !== indexToDelete)
    setTasks(newTasks)
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="bg-white w-full max-w-md p-6 rounded-lg shadow-lg">

        <h1 className="text-2xl font-bold text-center mb-4">
          TaskMaster
        </h1>

        {/* Input Section */}
        <div className="flex gap-2 mb-4">
          <input
            type="text"
            placeholder="Enter a task..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") addTask()
            }}
            className="flex-1 border rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <button
            onClick={addTask}
            className="bg-blue-500 text-white px-4 rounded hover:bg-blue-600"
          >
            Add
          </button>
        </div>

        {/* Task List */}
        <ul className="space-y-2">
          {tasks.map((task, index) => (
            <li
              key={index}
              className="flex justify-between items-center bg-gray-100 px-3 py-2 rounded"
            >
              <span>{task}</span>
              <button
                onClick={() => deleteTask(index)}
                className="text-red-500 hover:text-red-700"
              >
                Delete
              </button>
            </li>
          ))}
        </ul>

        {/* Task Count */}
        <p className="text-sm text-gray-500 text-center mt-4">
          You have {tasks.length} pending tasks.
        </p>

      </div>
    </div>
  )
}

export default App
