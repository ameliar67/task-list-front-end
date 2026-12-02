import PropTypes from 'prop-types';

import './Task.css';

const Task = ({ id, title, isComplete, isToggleComplete, deleteTask }) => {
  const buttonClass = isComplete ? 'tasks__item__toggle--completed' : '';

  console.log(isComplete + 'b');
  return (
    <li className="tasks__item">
      <button
        className={`tasks__item__toggle ${buttonClass}`}
        onClick={() => isToggleComplete(id)}
      >
        {title}
        {isComplete}
      </button>
      <button
        onClick={() => deleteTask(id)}
        className="tasks__item__remove button"
      >
        x
      </button>
    </li>
  );
};

Task.propTypes = {
  id: PropTypes.number.isRequired,
  title: PropTypes.string.isRequired,
  isComplete: PropTypes.bool.isRequired,
  isToggleComplete: PropTypes.func.isRequired,
  deleteTask: PropTypes.func.isRequired,
};

export default Task;
