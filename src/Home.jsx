import { useEffect, useState } from "react";

export default function Home() {
  const [input, setInput] = useState("");
  const [todoDate, setTodoDate] = useState("");
  const [todotime,setTodoTime]=useState("")
  const [modules, setModules] = useState(false);
  
  const [todos, setTodos] = useState(() => {
    const savedTodo = localStorage.getItem("todo");
    return savedTodo ? JSON.parse(savedTodo) : [];
  });

  useEffect(() => {
    const hasCompleted = todos.some(todo => todo.completed);
    setModules(hasCompleted);
  }, []);

  useEffect(() => {
    localStorage.setItem("todo", JSON.stringify(todos));
  }, [todos]);

  // Auto delete after 1 minute lifespan
  useEffect(() => {
    const timers = todos
      .filter((todo) => !todo.completed)
      .map((todo) => {
        const timePassed = Date.now() - todo.id;
        const timeLeft = 60000 - timePassed;

        if (timeLeft > 0) {
          return setTimeout(() => {
            deleteTodo(todo.id);
          }, timeLeft);
        }
        return null;
      });

    return () => {
      timers.forEach((timer) => timer && clearTimeout(timer));
    };
  }, [todos]);

  const addTodo = () => {
    if (input.trim() === "") {
      alert("No Todo");
      return;
    }

    const newTodo = {
      id: Date.now(), 
      text: input,
      date: todoDate,
      completed: false,
      time:todotime,
    };

    setTodos([...todos, newTodo]);
    setInput("");
    setTodoDate("");
  };

  const deleteTodo = (id) => {
    setTodos((prevTodos) => {
      const updated = prevTodos.filter((todo) => todo.id !== id);
      const hasCompleted = updated.some(todo => todo.completed);
      setModules(hasCompleted);
      return updated;
    });
  };

  const toggleTodo = (id) => {
    const updatedTodos = todos.map((todo) =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    );
    setTodos(updatedTodos);

    const hasCompleted = updatedTodos.some(todo => todo.completed);
    setModules(hasCompleted);
  };

  const activeTodos = todos.filter(todo => !todo.completed);
  const completedTodos = todos.filter(todo => todo.completed);

  return (
    <div className="p-8 bg-slate-50 min-h-screen font-sans">
      
      {/* Input Header Dashboard Card */}
      <div className="max-w-6xl mx-auto mb-8 bg-white p-6 rounded-lg shadow-sm border border-slate-200">
        <h1 className="text-2xl font-bold text-slate-800 mb-5">Todo Dashboard</h1>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            placeholder="What needs to be done?"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-[2] min-w-[200px] px-4 py-2.5 text-sm rounded-md border border-slate-300 focus:outline-none focus:border-indigo-500 transition-colors"
            onKeyDown={(e) => e.key === "Enter" && addTodo()}
          />
          <input 
            type="date" 
            value={todoDate}
            onChange={(e) => setTodoDate(e.target.value)}
            className="flex-1 min-w-[150px] px-4 py-2.5 text-sm rounded-md border border-slate-300 bg-slate-50 text-slate-700 focus:outline-none focus:border-indigo-500 transition-colors"
          />
          <input 
          type="time"
          value={todotime}
          onChange={(e)=>setTodoTime(e.target.value)
          
          }
           className="flex-1 min-w-[150px] px-4 py-2.5 text-sm rounded-md border border-slate-300 bg-slate-50 text-slate-700 focus:outline-none focus:border-indigo-500 transition-colors"
          />
           <button 
            onClick={addTodo}
            className="bg-indigo-600 text-white px-6 py-2.5 rounded-md text-sm font-semibold hover:bg-indigo-700 active:scale-95 transition-all"
          >
            Add Task
          </button>
        </div>
      </div>

      {/* Two-Column Grid Workstation Container */}
      <div className={`grid gap-8 max-w-6xl mx-auto items-start ${modules && completedTodos.length > 0 ? "grid-cols-1 lg:grid-cols-2" : "grid-cols-1"}`}>
        
        {/* 📦 Column 1: Pending Tasks Table Card */}
        <section className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200 bg-slate-50 flex justify-between items-center">
            <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider">Pending Tasks</h3>
            <span className="bg-slate-200 text-slate-700 text-xs font-bold px-2.5 py-0.5 rounded-full">{activeTodos.length}</span>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-slate-200 bg-slate-100/70">
                  <th className="p-3 pl-5 w-12 text-[11px] font-bold uppercase tracking-wider text-slate-500">Status</th>
                  <th className="p-3 text-[11px] font-bold uppercase tracking-wider text-slate-500">Task Details</th>
                  <th className="p-3 w-32 text-[11px] font-bold uppercase tracking-wider text-slate-500">Due Date</th>
                  <th className="p-3 w-20 text-right pr-5 text-[11px] font-bold uppercase tracking-wider text-slate-500">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {activeTodos.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="p-8 text-center text-sm text-slate-400 italic">No pending tasks left. Clear skies!</td>
                  </tr>
                ) : (
                  activeTodos.map((todo) => (
                    <tr key={todo.id} className="hover:bg-slate-50/50 transition-colors">
                      <td className="p-3 pl-5 align-middle">
                        <input
                          type="checkbox"
                          checked={todo.completed}
                          onChange={() => toggleTodo(todo.id)}
                          className="w-4 h-4 cursor-pointer accent-indigo-600 rounded"
                        />
                      </td>
                      <td className="p-3 align-middle text-sm font-medium text-slate-800 break-all">
                        {todo.text}
                      </td>
                      <td className="p-3 align-middle text-xs text-slate-500 whitespace-nowrap">
                        {todo.date ? `📅 ${todo.date}` : "—"}
                      </td>
                      <td className="p-3 align-middle text-right pr-5">
                        <button 
                          onClick={() => deleteTodo(todo.id)}
                          className="text-xs font-semibold text-red-600 px-2 py-1 rounded hover:bg-red-50 transition-colors"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* 📦 Column 2: Completed Tasks Table Card */}
        {modules && completedTodos.length > 0 && (
          <section className="bg-white rounded-lg border border-slate-200 shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-slate-200 bg-purple-50/40 flex justify-between items-center">
              <h3 className="text-sm font-bold text-purple-900 uppercase tracking-wider">Completed Archive</h3>
              <span className="bg-purple-100 text-purple-900 text-xs font-bold px-2.5 py-0.5 rounded-full">{completedTodos.length}</span>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-100/70">
                    <th className="p-3 pl-5 w-12 text-[11px] font-bold uppercase tracking-wider text-slate-500">Status</th>
                    <th className="p-3 text-[11px] font-bold uppercase tracking-wider text-slate-500">Task Details</th>
                    <th className="p-3 w-32 text-[11px] font-bold uppercase tracking-wider text-slate-500">Completed On</th>
                    <th className="p-3 w-20 text-right pr-5 text-[11px] font-bold uppercase tracking-wider text-slate-500">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {completedTodos.map((todo) => (
                    <tr key={todo.id} className="bg-slate-50/40">
                      <td className="p-3 pl-5 align-middle">
                        <input
                          type="checkbox"
                          checked={todo.completed}
                          onChange={() => toggleTodo(todo.id)}
                          className="w-4 h-4 cursor-pointer accent-purple-700 rounded"
                        />
                      </td>
                      <td className="p-3 align-middle text-sm text-slate-400 line-through break-all">
                        {todo.text}
                      </td>
                      <td className="p-3 align-middle text-xs text-slate-400 line-through whitespace-nowrap">
                        {todo.date ? `📅 ${todo.date}` : "—"}
                      </td>
                      <td className="p-3 align-middle text-right pr-5">
                        <button 
                          onClick={() => deleteTodo(todo.id)}
                          className="text-xs font-semibold text-red-600 px-2 py-1 rounded hover:bg-red-50 transition-colors"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </div>

    </div>
  );
}