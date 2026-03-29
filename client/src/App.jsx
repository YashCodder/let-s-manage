import { useState, useEffect } from "react";
import axios from "axios";
import Header from './components/Header.jsx'
import Tasklist from './components/TaskList.jsx'
import TaskInput from './components/TaskInput.jsx'
import TaskItems from './components/TaskItems.jsx'

function App() {
  const [users, setUsers] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    role: ""
  });


  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    const res = await axios.get("http://localhost:2000/users");
    setUsers(res.data);
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    await axios.post("http://localhost:2000/users", form);

    setForm({ name: "", email: "", role: "" });

    fetchUsers();
  }

  const handleDelete = async (id) => {
    console.log("Delete Id",id);
    await axios.delete(`http://localhost:2000/users/${id}`);
    fetchUsers();
  }

  const [tasks,setTasks] = useState([]);

  const addTask = (text)=>{
    const newTask = {
      id:Date.now(),
      text:text,
      completed:false
    };
    setTasks([...tasks,newTask]);
  }

  const deleteTask = (id)=>{
    setTasks(tasks.filter((task)=> task.id !== id));
  }

  const toggleTask =(id)=>{
    setTasks(
      tasks.map((task)=>{
        task.id === id?{...task, completed: !task.completed }:task
      })
    )
  }
  return (
  <div className="container">
    <Header />

    {/* TASK SECTION */}
    <div className="task-section">
      <h2>Task Manager</h2>
      <TaskInput addTask={addTask} />
      <Tasklist 
        tasks={tasks}
        deleteTask={deleteTask}
        toggleTask={toggleTask}
      />
    </div>

    {/* USER SECTION */}
    <div className="user-section">
      <h2>User Management</h2>

      <div className="form">
        <input name="name" placeholder="Name" value={form.name} onChange={handleChange} />
        <input name="email" placeholder="Email" value={form.email} onChange={handleChange} />
        <input name="role" placeholder="Role" value={form.role} onChange={handleChange} />
        <button onClick={handleSubmit}>Add User</button>
      </div>

      <div className="user-list">
        {users.map((user) => (
          <div className="user-card" key={user._id}>
            <p>{user.name} - {user.email}</p>
            <span className="role">{user.role}</span>
            <button onClick={() => handleDelete(user._id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  </div>
);
}

export default App;