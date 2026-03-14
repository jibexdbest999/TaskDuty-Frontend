import "./App.css";
import { Routes, Route, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import HomePage from "./Pages/HomePage";
import NewTaskPage from "./Pages/NewTaskPage";
import AllTasksPage from "./Pages/AllTasksPage";
import EditTaskPage from "./Pages/EditTaskPage";
import LoginPage from "./Pages/AuthenPages/LoginPage";
import SignUpPage from "./Pages/AuthenPages/SignUpPage"

function App() {
  const navigate = useNavigate()

  useEffect(() => {
    let timeout 

    const resetTimer = () => {
      clearTimeout(timeout)
      timeout = setTimeout(() => {
        localStorage.removeItem("token")
        localStorage.removeItem("user")
        alert("Session expired. Please login again.")
        navigate("/login")
      }, 10 * 60 * 1000)
    }

  window.addEventListener("mousemove", resetTimer)
  window.addEventListener("keydown", resetTimer)
  window.addEventListener("click", resetTimer)

  resetTimer()
  return () => {
      clearTimeout(timeout)
      window.removeEventListener("mousemove", resetTimer)
      window.removeEventListener("keydown", resetTimer)
      window.removeEventListener("click", resetTimer)
    }
  }, [ navigate ])

  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/newtask" element={<NewTaskPage />} />
        <Route path="/mytask" element={<AllTasksPage />} />
        <Route path="/edittask/:id" element={<EditTaskPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignUpPage />} />
      </Routes>
    </>
  );
}

export default App;
