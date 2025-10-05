
import './App.css';
import TodoList from './components/TodoList';
import { TodosContext } from './components/contexts/TodosContexts.js';
import { useState } from 'react';
import {v4 as uuidv4} from 'uuid';
const initialTodos = [
  {
    id:uuidv4(),
    title:"Reading a book",
    details:"Rich Dad Poor Dad",
    isCompleted: false,
  },
  {
    id:uuidv4(),
    title:"Go for a walk",
    details:"Evening walk in the park",
    isCompleted: true,
  },
  {
    id:uuidv4(),
    title:"Grocery shopping",
    details:"Buy vegetables and fruits",
    isCompleted: false,
  },
]
function App() {
  const [todos, setTodos] = useState(initialTodos)
  return (
    <div className="App" 
    style={{ 
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: '#191b1f',
      height: '100vh'
       }}>
    <TodosContext.Provider
    value= {{todos, setTodos}}>
      <TodoList />
    </TodosContext.Provider>
    </div>
  );
}

export default App;
