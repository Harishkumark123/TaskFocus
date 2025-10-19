import ProgressTracker from "./Components/ProgressTracker";
import TaskList from "./Components/TaskList";
import Taskform from "./Components/Taskform";



export default function App() {
    return(
    <div> 
     <h1>Task Focus</h1>
     <p>Our friendly TaskManager</p>
     <TaskList/>
     <Taskform/>
     <ProgressTracker/>
     <button>Clear all tasks</button> 
    </div>
    );
}

