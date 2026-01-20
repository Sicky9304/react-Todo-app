import { useState, } from 'react';
import '../Todo/Todo.css';
import { TodoForm } from './TodoForm';
import { TodoList } from './TodoList';
import { TodoDate } from './TodoDate';
import { getLocalStorageTodoData, setLocalStorageTodoData } from './todoLocalStorage';



const Todo = () => {
    const [task, setTask] = useState(() => getLocalStorageTodoData());

    const handleFormSubmit = (inputValue) => {
        const { id, content, checked } = inputValue;

        if (!content) return;

        //? To check if the data is already existing or not
        // if (task.includes(inputValue)) return;
        const ifTodoContentMatched = task.find((curTask) => curTask.content === content);
        if (ifTodoContentMatched) return;

        setTask((prevTask) => [...prevTask, { id, content, checked }]);
    }

    //todo Add data to local storage
    setLocalStorageTodoData(task);




    // Todo handleDeleteTodo Function
    const handleDeleteTodo = (value) => {
        const updatedTask = task.filter((curTask) => curTask.content !== value);
        setTask(updatedTask);
    }

    const handleClearTodo = () => {
        setTask([]);
    }

    // Todo handleCheckedTodo Function

    const HandleCheckedTodo = (content) => {
        const updatedTask = task.map((curTask) => {
            if (curTask.content === content) {
                return { ...curTask, checked: !curTask.checked };
            }
            else {
                return curTask;
            }
        });
        setTask(updatedTask);
    }


    return (

        <section className='main-div'>
            <header>
                <h1>Todo List</h1>
                <TodoDate />
            </header>

            <TodoForm onAddTodo={handleFormSubmit} />

            <section className='myUnordList'>
                <ul>
                    {
                        task.map((curTask) => {
                            return (
                                <TodoList
                                    key={curTask.id}
                                    data={curTask.content}
                                    checked={curTask.checked}
                                    onHandleDeleteTodo={handleDeleteTodo}
                                    onHandleCheckedTodo={HandleCheckedTodo}
                                />
                            );
                        })
                    }
                </ul>
            </section>
            <section>
                <button className='clear-btn' onClick={handleClearTodo} >Clear All</button>
            </section>
        </section>

    );
}

export default Todo;