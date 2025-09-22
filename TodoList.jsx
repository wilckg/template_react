// src/TodoList.js

import React, { useState, useEffect } from 'react';
import axios from 'axios';

// URL do Flask (ajuste para o seu endereço se necessário)
const API_URL = 'http://localhost:5000/tasks';

const TodoList = () => {
    const [tasks, setTasks] = useState([]);
    const [newTask, setNewTask] = useState('');
    const [editTaskId, setEditTaskId] = useState(null);
    const [editTaskText, setEditTaskText] = useState('');

    // Função para carregar as tarefas
    useEffect(() => {
        axios.get(API_URL)
            .then(response => setTasks(response.data.tarefas))
            .catch(error => console.log("Erro ao carregar tarefas", error));
    }, []);

    // Função para adicionar nova tarefa
    const addTask = () => {
        if (!newTask) return;
        axios.post(API_URL, { tarefa: newTask })
            .then(response => {
                setTasks([...tasks, { id: tasks.length + 1, tarefa: newTask, status: false }]);
                setNewTask('');
            })
            .catch(error => console.log("Erro ao adicionar tarefa", error));
    };

    // Função para deletar tarefa
    const deleteTask = (id) => {
        axios.delete(`${API_URL}/${id}`)
            .then(response => {
                setTasks(tasks.filter(task => task.id !== id));
            })
            .catch(error => console.log("Erro ao deletar tarefa", error));
    };

    // Função para atualizar tarefa
    const updateTask = () => {
        axios.put(`${API_URL}/${editTaskId}`, { tarefa: editTaskText })
            .then(response => {
                const updatedTasks = tasks.map(task => 
                    task.id === editTaskId ? { ...task, tarefa: editTaskText } : task
                );
                setTasks(updatedTasks);
                setEditTaskId(null);
                setEditTaskText('');
            })
            .catch(error => console.log("Erro ao atualizar tarefa", error));
    };

    return (
        <div className="todo-container">
            <h1>Todo List</h1>

            <div className="task-input">
                <input 
                    type="text" 
                    value={newTask} 
                    onChange={(e) => setNewTask(e.target.value)} 
                    placeholder="Nova tarefa" 
                />
                <button onClick={addTask}>Adicionar</button>
            </div>

            <div className="task-list">
                {tasks.map((task) => (
                    <div key={task.id} className="task-item">
                        {editTaskId === task.id ? (
                            <div>
                                <input 
                                    type="text" 
                                    value={editTaskText} 
                                    onChange={(e) => setEditTaskText(e.target.value)} 
                                />
                                <button onClick={updateTask}>Salvar</button>
                                <button onClick={() => setEditTaskId(null)}>Cancelar</button>
                            </div>
                        ) : (
                            <div>
                                <span>{task.tarefa}</span>
                                <button onClick={() => setEditTaskId(task.id) && setEditTaskText(task.tarefa)}>Editar</button>
                                <button onClick={() => deleteTask(task.id)}>Deletar</button>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TodoList;
