import { useState } from 'react';
import PropTypes from 'prop-types';

const kDefaultFormState = {
    title: ''
};
const NewTaskForm = ({ onNewTask }) => {
    const [formData, setFormData] = useState(kDefaultFormState);
    const handleChange = (event) => {
        const {name, value } = event.target;


        setFormData(formData => {
            return {
                ...formData,
                [name]: value
            };
        });
    };

    const handleSubmit = event => {
        event.preventDefault();
        onNewTask(formData);
        setFormData(kDefaultFormState);
    };

    const makeControlledInput = (inputTitle) => {
        return (
            <input
                type="text"
                id={inputTitle}
                name={inputTitle}
                value={formData[inputTitle]}
                onChange={handleChange}
            />
        );
    };

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label htmlFor={`title`}>Task title: </label>
                {makeControlledInput('title')}
            </div>

            <div>
                <input type="submit" value="Add a task" />
            </div>
        </form>
    );
};

NewTaskForm.propTypes = {
    onNewTask: PropTypes.func.isRequired,
};


export default NewTaskForm;