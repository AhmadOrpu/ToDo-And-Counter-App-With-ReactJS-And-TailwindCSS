import { useState } from "react";
import { initialData, moreInitialData } from "../data/initialData";

let nextId = 100;

const Todos = () => {
    const [todos, setTodos] = useState([]);
    const [editId, setEditId] = useState(null);
    const [editText, setEditText] = useState("");
    const [newTodo, setNewTodo] = useState("");

    const handleTodo = () => {
        setTodos(initialData);
    };
    const handleMoreTodo = () => {
        setTodos([...todos, ...moreInitialData]);
    };

    const handleAddTodo = () => {
        if (newTodo.trim() === "") return;

        const newItem = {
            id: nextId++,
            title: newTodo.trim(),
            completed: false,
        };
        setTodos([...todos, newItem]);
        setNewTodo("");
    };

    const handleDeleteTodo = (id) => {
        const newTodos = todos.filter((todo) => todo.id !== id);
        setTodos(newTodos);
    };

    const handleEditTodo = (id, currentText) => {
        setEditId(id);
        setEditText(currentText);
    };
    const handleSaveTodo = () => {
        const newTodos = todos.map((todo) =>
            todo.id === editId ? { ...todo, title: editText } : todo
        );
        setTodos(newTodos);
        setEditId(null);
        setEditText("");
    };

    return (
        <div className="min-h-screen w-full flex justify-center items-start bg-rose-100 py-10">
            <div className="bg-rose-300 w-[95%] sm:w-[85%] md:w-[75%] lg:w-[60%] xl:w-[45%] max-w-2xl p-4 sm:p-6 rounded-2xl shadow-lg mt-8">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 w-full">
                    <input
                        type="text"
                        value={newTodo}
                        onChange={(e) => setNewTodo(e.target.value)}
                        className="input-field flex-1 px-3 py-2 border border-purple-400 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-600 w-full sm:w-auto"
                        placeholder="Add a todo"
                    />
                    <button
                        className="add-btn w-full sm:w-auto bg-indigo-500 hover:bg-indigo-600 text-white px-4 py-2 rounded-md transition duration-300"
                        onClick={handleAddTodo}
                    >
                        Add
                    </button>
                </div>

                <ul className="mt-6 list-disc list-inside space-y-2">
                    {todos.map((todo) => (
                        <li
                            className="p-3 border-b border-green-300 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2"
                            key={todo.id}
                        >
                            {editId === todo.id ? (
                                <div className="flex flex-col sm:flex-row items-center gap-2 w-full">
                                    <input
                                        type="text"
                                        className="input-field flex-1 px-2 py-1 border border-purple-400 rounded-md"
                                        value={editText}
                                        onChange={(e) =>
                                            setEditText(e.target.value)
                                        }
                                    />
                                    <div className="flex gap-2">
                                        <button
                                            className="save-btn bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded-md transition"
                                            onClick={handleSaveTodo}
                                        >
                                            Save
                                        </button>
                                        <button
                                            className="delete-btn bg-rose-500 hover:bg-rose-600 text-white px-3 py-1 rounded-md transition"
                                            onClick={() => setEditId(null)}
                                        >
                                            Cancel
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <div className="flex flex-col sm:flex-row items-center justify-between w-full gap-2">
                                    <span className="text-gray-800 font-medium break-words">
                                        {todo.title}
                                    </span>
                                    <div className="flex gap-2">
                                        <button
                                            className="delete-btn bg-rose-500 hover:bg-rose-600 text-white px-3 py-1 rounded-md transition"
                                            onClick={() =>
                                                handleDeleteTodo(todo.id)
                                            }
                                        >
                                            Delete
                                        </button>
                                        <button
                                            className="edit-btn bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded-md transition"
                                            onClick={() =>
                                                handleEditTodo(
                                                    todo.id,
                                                    todo.title
                                                )
                                            }
                                        >
                                            Edit
                                        </button>
                                    </div>
                                </div>
                            )}
                        </li>
                    ))}
                </ul>

                <div className="flex flex-wrap justify-center gap-3 mt-6">
                    <button
                        className="save-btn bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md transition"
                        onClick={handleTodo}
                    >
                        Load Data
                    </button>
                    <button
                        className="add-btn bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-md transition"
                        onClick={handleMoreTodo}
                    >
                        Load More Data
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Todos;
