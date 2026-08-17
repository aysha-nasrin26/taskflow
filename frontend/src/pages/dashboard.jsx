import { useEffect, useState } from "react";
import api from "../api/axios";
import Input from "../components/Input";
import Button from "../components/Button";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

import "../styles/dashboard.css";
import "../styles/navbar.css";
import "../styles/login.css";
import "../styles/global.css";
//dashboard component start
function Dashboard() {
  //Data store
  const [user, setUser] = useState(null);//create state setuser-backgorund data get and state update

  const [tasks, setTasks] = useState([]);

  const [newTask, setNewTask] = useState("");//newtask stored

  const [search, setSearch] = useState("");

  const [filterStatus, setFilterStatus] = useState("");

  const [sort, setSort] = useState("title");

  const [deadline, setDeadline] = useState("");//date picker value store

  const [editingId, setEditingId] = useState(null);
  
  const [priority,setPriority]=useState("Medium");

  const [status,setStatus]=useState("Pending");

  const [stats, setStats] = useState(null);

  const navigate = useNavigate();

  const [page, setPage] = useState(1);
const limit = 5;
  //automatically run the function to open the page
  useEffect(() => {
    fetchUser();/*pg load and then call so api dont call repeated*/
    fetchTasks();/*task list load runs automatically*/
    fetchStats();
  }, []);//[]-only run on the pg in 1st time
  useEffect(() => {
    fetchTasks();
}, [page, search, filterStatus, sort]);//auto refresh[this is called a dependency array]

  //get the curret user details for the backend
  const fetchUser = async () => {
    try {
      const token = localStorage.getItem("token");//to retrieve the jwt token from storage
      console.log("TOKEN =", token);

      const response = await api.get("/me", {//call the backend endpoint
        headers: {//req header start
          Authorization: `Bearer ${token}`,//to communicate user
        },
      });

      setUser(response.data);
    } catch (error) {//if api fail
      console.log(error.response?.data || error.message);
    }
  };
const handleAddTask = async () => {//send a new task to backend
  console.log("Add Task button clicked"); 
  try {
        // ✅ Validation Start
        if (newTask.trim() === "") {//remove spaces
            toast.warning("Task Title Required");
            return;
        }

        if (deadline === "") {
            toast.warning("Select Deadline");
            return;
        }
        // ✅ Validation End
        const token = localStorage.getItem("token");//retrieve JWT
        console.log("TOKEN =", token);

        console.log(newTask);
        if (editingId) {

          await api.put(
          `/tasks/${editingId}`,
          {
              title: newTask,
              priority: priority,
              status: status,
              deadline: deadline
          },
          {
              headers:{
                  Authorization:`Bearer ${token}`
              }
          }
      );

      setEditingId(null);
      toast.success("Task Updated Successfully");
    }
        else{

        await api.post(
            "/tasks",
            {
                title:newTask,
                priority:priority,
                status:status,
                deadline:deadline
            },
            {
                headers:{
                    Authorization:`Bearer ${token}`
                }
            }
        );
        toast.success("Task Added Successfully");
    }
    setNewTask("");

    setDeadline("");

    setPriority("Medium");

    setStatus("Pending");

    fetchTasks();
    fetchStats();

    } catch (error) {
        console.log(error.response?.data || error.message);
    }
};
const handleComplete = async (task) => {//taskid receive which task completed
    try {

        const token = localStorage.getItem("token");
        console.log("TOKEN =", token);

        await api.put(//existing task update
            `/tasks/${task.id}`,
            {
              title: task.title,
              priority: task.priority,
              status: "Completed",
              deadline: task.deadline
            },
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }
        );
        toast.success("Task Updated Successfully");

        fetchTasks();

    } catch (error) {
        console.log(error.response?.data || error.message);
    }
};
const handleMoveTask = async (task, newStatus) => {
    try {
        const token = localStorage.getItem("token");
        await api.put(
            `/tasks/${task.id}`,
            {
                id:1,
                title: task.title,
                priority: task.priority,
                status: newStatus,
                deadline: task.deadline
            },
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        toast.success("Task moved successfully");

        fetchTasks();
        fetchStats();

    } catch (error) {
        console.log(error.response?.data || error.message);
        toast.error("Unable to move task");
    }
};
  //this function to get the all task from backend
const fetchTasks = async () => {
  try {
    const token = localStorage.getItem("token");
    console.log("TOKEN =", token);

    const response = await api.get("/tasks", {
        params: {
        page: page,
        limit: limit,
        search: search,
        status: filterStatus,
        sort: sort
    },
    headers: {
        Authorization: `Bearer ${token}`
    }
});

    //json array is stored in state and then ui is automatic render 
    setTasks(response.data);

  } catch (error) {
    console.log(error.response?.data || error.message);
  }
};
const fetchStats = async () => {

    try{

        const token=localStorage.getItem("token");

        const response=await api.get("/tasks/stats",{

            headers:{
                Authorization:`Bearer ${token}`
            }

        });
        setStats(response.data);
    }
    catch(error){
        console.log(error.response?.data || error.message);
    }

}
const handleDelete = async(taskId)=>{
    const confirmDelete = window.confirm(
        "Are you sure you want to delete this task?"
    );
    if(!confirmDelete){
        return;
    }
    try{
        const token=localStorage.getItem("token");
        await api.delete(
            `/tasks/${taskId}`,
            {
                headers:{
                    Authorization:`Bearer ${token}`
                }
            }
        );
        toast.success("Task Deleted Successfully");

        fetchTasks();
        fetchStats();

    }
    catch(error){
        console.log(error.response?.data || error.message);
    }
}
const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
};
const todoTasks = tasks.filter(
    (task) => task.status === "Pending"
);

const progressTasks = tasks.filter(
    (task) => task.status === "In Progress"
);

const doneTasks = tasks.filter(
    (task) => task.status === "Completed"
);
  return (
    <div className="container mt-4">
    <Input
    type="text"
    placeholder="Enter Task"
    value={newTask}//input task value = state
    onChange={(e) => setNewTask(e.target.value)}//if user type then save to state
/>
    {editingId && (
    <Button
    text="Cancel"
    onClick={()=>{
    setEditingId(null);
    setNewTask("");
    setPriority("Medium");
    setStatus("Pending");
    setDeadline("");
    }}
    />
    )}
    <Input
    type="text"
    placeholder="Search Task..."
    value={search}
    onChange={(e) => setSearch(e.target.value)}
/>
    <select
    value={filterStatus}
    onChange={(e) => setFilterStatus(e.target.value)}
>
    <option value="">All Tasks</option>
    <option value="Pending">
        Pending
    </option>
    <option value="In Progress">
        In Progress
    </option>
    <option value="Completed">
        Completed
    </option>
</select>
<select
    value={sort}
    onChange={(e) => setSort(e.target.value)}
>
<option value="id">Latest</option>
<option value="title">Title A-Z</option>
<option value="-title">Title Z-A</option>
<option value="priority">Priority</option>
<option value="deadline">Deadline</option>
</select>
    <Input
        type="date"
        value={deadline}
        onChange={(e) => setDeadline(e.target.value)}
    />
        <Button
        text={editingId ? "Update Task" : "Add Task"}
        className={
        editingId
        ? "btn btn-warning"
        : "btn btn-primary"
        }
        onClick={handleAddTask}
        />
      <h1>Dashboard</h1>

        <Button
            text="Logout"
            onClick={handleLogout}
            className="logout-btn"
        />

      {user && (//if only show the code when the user is available
        <>
          <h2>Welcome, {user.username} 👋</h2>
      {stats && (//conditional rendering

        <div className="stats">

        <div className="stats-card">
        <h2>{stats.total_tasks}</h2>
        <p>Total</p>
        </div>

        <div className="stats-card">
        <h2>{stats.pending}</h2>
        <p>Pending</p>
        </div>

        <div className="stats-card">
        <h2>{stats.completed}</h2>
        <p>Completed</p>
        </div>

        <div className="stats-card">
        <h2>{stats.in_progress}</h2>
        <p>Progress</p>
        </div>

    </div>
)}
        <p>{user.email}</p>
        </>
      )}
<h2>Task Board</h2>
<div className="row mt-4">
  {/* TO DO */}
  <div className="col-md-4">
    <h4 className="text-center">📝 To Do</h4>
    {tasks
      .filter((task) => task.status === "Pending")
      .map((task) => (
        <div className="task-card mb-3" key={task.id}>
          <h5>{task.title}</h5>
          <p>
            <strong>Priority:</strong> {task.priority}
          </p>
          <p>
            <strong>Deadline:</strong>{" "}
            {task.deadline
              ? new Date(task.deadline).toLocaleDateString()
              : "No Deadline"}
          </p>
          <select
            className="form-select mb-2"
            value={task.status}
            onChange={(e) =>
              handleMoveTask(task, e.target.value)
            }>
            <option value="Pending">To Do</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Done</option>
          </select>
          <Button
            text="Edit"
            onClick={() => {
              setEditingId(task.id);
              setNewTask(task.title);
              setDeadline(task.deadline);
              setPriority(task.priority);
              setStatus(task.status);
              window.scrollTo({
                top:0,
                behavior:"smooth"
            });
            }}
          />
          <Button
            text="Delete"
            onClick={() => handleDelete(task.id)}
          />
        </div>
      ))}
  </div>
  {/* IN PROGRESS */}
  <div className="col-md-4">
    <h4 className="text-center">🚀 In Progress</h4>
    {tasks
      .filter((task) => task.status === "In Progress")
      .map((task) => (
        <div className="task-card mb-3" key={task.id}>
          <h5>{task.title}</h5>
          <p>
            <strong>Priority:</strong> {task.priority}
          </p>
          <p>
            <strong>Deadline:</strong>{" "}
            {task.deadline
              ? new Date(task.deadline).toLocaleDateString()
              : "No Deadline"}
          </p>
          <select
            className="form-select mb-2"
            value={task.status}
            onChange={(e)=>
            handleMoveTask(task,e.target.value)
            }>
            <option value="Pending">To Do</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Done</option>
          </select>
          <Button
            text="Edit"
            onClick={() => {
              setEditingId(task.id);
              setNewTask(task.title);
              setDeadline(task.deadline);
              setPriority(task.priority);
              setStatus(task.status);
              window.scrollTo({
                top:0,
                behavior:"smooth"
            });
            }}
          />
          <Button
            text="Delete"
            onClick={() => handleDelete(task.id)}
          />
        </div>
      ))}
  </div>
  {/* DONE */}
  <div className="col-md-4">
    <h4 className="text-center">✅ Done</h4>
    {tasks
      .filter((task) => task.status === "Completed")
      .map((task) => (
        <div className="task-card mb-3" key={task.id}>
          <h5>{task.title}</h5>
          <p>
            <strong>Priority:</strong> {task.priority}
          </p>
          <p>
            <strong>Deadline:</strong>{" "}
            {task.deadline
              ? new Date(task.deadline).toLocaleDateString()
              : "No Deadline"}
          </p>
          <select
            className="form-select mb-2"
            value={task.status}
            onChange={(e) =>
              handleMoveTask(task, e.target.value)
            }>
            <option value="Pending">To Do</option>
            <option value="In Progress">In Progress</option>
            <option value="Completed">Done</option>
          </select>
          <Button
            text="Edit"
            onClick={() => {
              setEditingId(task.id);
              setNewTask(task.title);
              setDeadline(task.deadline);
              setPriority(task.priority);
              setStatus(task.status);
              window.scrollTo({
                top:0,
                behavior:"smooth"
            });
            }}
          />
          <Button
            text="Delete"
            onClick={() => handleDelete(task.id)}
          />
        </div>
      ))}
  </div>
</div>
{/* Pagination */}
        <div className="d-flex justify-content-center align-items-center gap-3 mt-4">
        <Button
            text="Previous"
            onClick={() => {
            if (page > 1) {
                setPage(page - 1);
            }
            }}
        />
        <span className="fw-bold">
            Page {page}
        </span>
        <Button
            text="Next"
            onClick={() => {
            setPage(page + 1);
            }}
        />
        </div>
    </div>
  );
}
export default Dashboard;