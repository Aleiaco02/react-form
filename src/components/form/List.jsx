import { useState } from "react"

const List = () => {

    const articles = ["10 Tips to Boost Your Productivity", "Complete Guide to Home Workouts", "Secrets of a Balanced Diet",];

    const [tasks, setTasks] = useState(articles);
    const [newTask, setNewTask] = useState('');

    const addTask = e => {
        e.preventDefault();
        const cleanTask = newTask.trim();

        const capitalized = cleanTask.charAt(0).toUpperCase() + cleanTask.slice(1).toLowerCase();

        const updatedTasks = [...tasks, capitalized];
        setTasks(updatedTasks);
        setNewTask('');
    };

    const removeTask = i => {
        const updatedTasks = tasks.filter((task, index) => {
            return index !== i
        });
        setTasks(updatedTasks);
    }

    return (
        <>
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-6">
                        <form onSubmit={addTask} className="d-flex gap-2">
                            <input
                                type="text"
                                placeholder='Inserisci un nuovo articolo'
                                value={newTask}
                                onChange={(e) => setNewTask(e.target.value)}
                                className="form-control"
                            />
                            <button type='submit' className="btn btn-primary">Aggiungi</button>
                        </form>
                    </div>
                </div>

                <ul className="list-group mt-3">
                    {tasks.map((task, index) => (
                        <li key={index} className="list-group-item d-flex justify-content-between align-items-center">
                            {task}
                            <button className="btn btn-danger btn-sm" onClick={() => removeTask(index)}>X</button>
                        </li>
                    ))}
                </ul>
            </div >
        </>
    )
}

export default List