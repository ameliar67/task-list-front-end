import TaskList from './components/TaskList.jsx';
import NewTaskForm from './components/NewTaskForm.jsx';
import './App.css';
import { useState, useEffect } from 'react';
import axios from 'axios';

const kbaseURL = 'http://127.0.0.1:5000/tasks';

const createNewTaskAPI = (data) => {
  return axios.post(kbaseURL, { description: '', ...data })
    .then((result) => {
      return convertFromAPI(result.data);
    });
};
const convertFromAPI = apiTask => {
  const newTask = {
    ...apiTask,
    title: apiTask.title ? apiTask.title : 'Unknown',
    taskId: apiTask.task_id ? apiTask.task_id : null,
    isComlete: apiTask.is_comlete
  };
  return newTask;
};

const App = () => {
  const [tasks, setTasks] = useState([]);
  const [errorMessage, setErrorMessage] = useState('');

  const deleteTaskAPI = (id) => {
    return axios.delete(`${kbaseURL}/${id}`);
  };

  const completeTaskAPI = (id) => {
    const task = tasks.find((task) => task.id === id);
    if (!task.is_complete) {
      return axios.patch(`${kbaseURL}/${id}/mark_complete`);
    } else {
      return axios.patch(`${kbaseURL}/${id}/mark_incomplete`);
    }
  };

  const deleteTask = (id) => {
    return deleteTaskAPI(id).then(() => {
      setTasks((taskData) => {
        return taskData.filter((task) => task.id !== id);
      });
    });
  };

  const toggleComplete = (id) => {
    return completeTaskAPI(id).then(() => {
      console.log(tasks);
      setTasks((tasks) => {
        return tasks.map((task) =>
          task.id === id ? { ...task, is_complete: !task.is_complete } : task,
        );
      });
    });
  };

  const handleNewTask = (data) => {
    createNewTaskAPI(data)
      .then(newTask => {
        setTasks(taskData => [...taskData, newTask]);
      }).catch(error => {
        console.log(error);
        setErrorMessage(<section>{error.response?.data?.details ?? 'Could not create task'}</section>);
      });
  };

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

          <NewTaskForm onNewTask={handleNewTask} />
          <TaskList
            tasks={tasks}
            deleteTask={deleteTask}
            isToggleComplete={toggleComplete}
          />

        </div>
      </main>
    </div>
  );
};

export default App;
