import TaskList from './components/TaskList.jsx';
import './App.css';
import { useState, useEffect } from 'react';
import axios from 'axios';

const kbaseURL = 'http://127.0.0.1:5000/tasks';

const App = () => {
  const [tasks, setTasks] = useState([]);
  const [errorMessage, setErrorMessage] = useState('');

  const deleteTaskAPI = (id) => {
    return axios.delete(`${kbaseURL}/${id}`);
  };

  const completeTaskAPI = (id) => {
    return axios.patch(`${kbaseURL}/${id}/mark_complete`);
  };

  const uncompleteTaskAPI = (id) => {
    return axios.patch(`${kbaseURL}/${id}/mark_incomplete`);
  };

  const deleteTask = (id) => {
    return deleteTaskAPI(id).then(() => {
      setTasks((taskData) => {
        return taskData.filter((task) => task.id !== id);
      });
    });
  };

  const toggleComplete = (id) => {
    const taskCompleted = tasks.filter((task) => task.id === id);
    if (!taskCompleted) {
      return completeTaskAPI(id).then(() => {
        console.log(tasks);
        setTasks((tasks) => {
          return tasks.map((task) =>
            task.id === id ? { ...task, is_complete: !task.is_complete } : task,
          );
        });
      });
    } else {
      return uncompleteTaskAPI(id).then(() => {
        console.log(tasks);
        setTasks((tasks) => {
          return tasks.map((task) =>
            task.id === id ? { ...task, is_complete: !task.is_complete } : task,
          );
        });
      });
    }
  };

  // const handlePetCat = (id) => {
  //   return petCatAPI(id).then(() => {
  //     setCatData((catData) => {
  //       return catData.map((cat) => (cat.id === id ? petCat(cat) : cat));
  //     });
  //   });
  // };

  useEffect(() => {
    axios
      .get(kbaseURL)
      .then((response) => {
        console.log(response);
        setTasks(response.data);
      })
      .catch((error) => {
        console.log(error);
        setErrorMessage(<section>{error.response.data.message}</section>);
      });
  }, []);

  return (
    <div className="App">
      <header className="App-header">
        <h1>Ada&apos;s Task List</h1>
      </header>
      <main>
        <p>{errorMessage}</p>
        <div>
          {
            <TaskList
              tasks={tasks}
              deleteTask={deleteTask}
              isToggleComplete={toggleComplete}
            />
          }
        </div>
      </main>
    </div>
  );
};

export default App;
