import { FiEdit } from "react-icons/fi";
import { RiDeleteBin6Line } from "react-icons/ri";
import { useEffect, useState } from 'react'
import { v4 as uuidv4 } from 'uuid';

function ToDo() {

    const [todo, setTodo] = useState("");
    const [todos, setTodos] = useState([]);
    const [showFinished, setShowFinished] = useState(true);

    useEffect(() => {
        let todoString = localStorage.getItem("todos")
        if (todoString) {
            let todos = JSON.parse(localStorage.getItem("todos"))
            setTodos(todos)
        }
    }, [])

    const saveToLocalStore = (params) => {
        localStorage.setItem(("todos"), JSON.stringify(todos));
    }

    const toggleFinished = () => {
        setShowFinished(!showFinished);
    }

    const handleAdd = () => {
        setTodos([...todos, { id: uuidv4(), todo, isCompleted: false }])
        setTodo("")
        saveToLocalStore()
    };

    const handleEdit = (e, id) => {
        let t = todos.filter(i => i.id === id)
        setTodo(t[0].todo)
        let newTodos = todos.filter(item => {
            return item.id != id;
        });
        setTodos(newTodos);
        saveToLocalStore()
    };

    const handleDelete = (e, id) => {
        let newTodos = todos.filter(item => {
            return item.id != id;
        });
        setTodos(newTodos);
        saveToLocalStore()
    };

    const handleChange = (e) => {
        setTodo(e.target.value);
    };

    const handleCheckbox = (e) => {
        let id = e.target.name;
        let index = todos.findIndex(item => {
            return item.id === id;
        })
        let newTodos = [...todos];
        newTodos[index].isCompleted = !newTodos[index].isCompleted;
        setTodos(newTodos);
        saveToLocalStore()
    };
    return (
        <section>
            <div className='mx-3 md:container md:mx-auto my-5 rounded-xl p-5 bg-blue-50 min-h-[80vh] md:w-1/2'>
                <h1 className='font-bold text-center text-3xl'>Taskify: Your Personal Productivity Hub</h1>
                <div className='addTodo my-5 flex flex-col gap-4'>
                    <h2 className='text-2xl font-bold'>Add To-do's</h2>
                    <div className='flex gap-2'>
                        <input onChange={handleChange} value={todo} type="text" className='w-full bg-white rounded-full px-5 py-2' />
                        <button onClick={handleAdd} disabled={todo.length <= 3} className='bg-blue-600 disabled:bg-blue-200 hover:bg-blue-950 px-5 py-2 text-md font-bold text-white rounded-full'>Save</button>
                    </div>
                </div>
                {/* TO-do's to be showed */}
                <input className='my-4' onChange={toggleFinished} type="checkbox" checked={showFinished} /> Show Finished
                <h2 className='text-2xl font-bold'>Your To-do's</h2>
                {todos.length === 0 && <div className='m-5 text-gray-400 '>No To-Do's to display</div>}
                <div className='todos'>
                    {/* Checkbox */}
                    {todos.map(item => {
                        return (showFinished || !item.isCompleted) && (
                            <div key={item.id} className='todo flex justify-between my-3'>
                                <div className='flex gap-5'>
                                    <input onChange={handleCheckbox} name={item.id} type="checkbox" checked={item.isCompleted} />
                                    <div className={item.isCompleted ? "line-through" : ""}>{item.todo}</div>
                                </div>
                                {/* Edit and Delete buttons */}
                                <div className="buttons flex h-full">
                                    <button onClick={(e) => { handleEdit(e, item.id) }} className='bg-gray-600 hover:bg-blue-700 p-3 py-1 text-sm font-bold text-white rounded-md mx-2'><FiEdit /></button>
                                    <button onClick={(e) => { handleDelete(e, item.id) }} className='bg-gray-600 hover:bg-blue-700 p-3 py-1 text-sm font-bold text-white rounded-md mx-2'><RiDeleteBin6Line /></button>
                                </div>
                            </div>
                        );
                    })}

                </div>
            </div>
        </section>
    );
};

export default ToDo;
