import TaskList from './components/TaskList.jsx';
import './App.css';
import { useState, useEffect } from 'react';
import axios from 'axios';

const TASKS = [
  {
    id: 1,
    title: 'Mow the lawn',
    isComplete: false,
  },
  {
    id: 2,
    title: 'Cook Pasta',
    isComplete: true,
  },
];

const App = () => {
  const [tasks, setTasks] = useState(TASKS);
  const [errorMessage, setErrorMessage] = useState('');

  const toggleComplete = (id) => {
    setTasks(tasks => tasks.map(task =>
      task.id === id ? { ...task, isComplete: !task.isComplete } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(prevTasks => prevTasks.filter((task) => {
      return task.id !== id;
  }));
  };

  useEffect(() => {
    axios.get('http://127.0.0.1:5000/tasks')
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
        <div>{<TaskList tasks={tasks} deleteTask={deleteTask} isToggleComplete={toggleComplete}/>}</div>
      </main>
    </div>
  );
};

export default App;
