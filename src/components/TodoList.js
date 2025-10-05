import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Container from '@mui/material/Container';
import Divider from '@mui/material/Divider';
import ToggleButton from '@mui/material/ToggleButton';
import ToggleButtonGroup from '@mui/material/ToggleButtonGroup';
import Todo from './Todo';
import Grid from '@mui/material/Grid';
import TextField from '@mui/material/TextField';

//Components

//Others
import { TodosContext } from './contexts/TodosContexts.js';
import { useContext,useState,useEffect} from 'react';
import {v4 as uuidv4} from 'uuid';


export default function TodoList() {
  const {todos, setTodos} = useContext(TodosContext);
  
const [titleInput,setTitleInput]=useState("");
const [displayedTodosType,setDisplayedTodosType]=useState("all");

// Filteraion arrays
const completedTodos = todos.filter((t)=>{
  return t.isCompleted
})
const notCompletedTodos = todos.filter((t)=>{
  return !t.isCompleted
})
let todosToBeRendered=todos;

if(displayedTodosType==="completed"){
  todosToBeRendered=completedTodos;
}
else if 
  (displayedTodosType==="non-completed"){
  todosToBeRendered=notCompletedTodos;
}
else{
  todosToBeRendered=todos;
}


const TodosJsx=todosToBeRendered.map((t)=>{
  return <Todo key={t.id} todo={t}/>
});


useEffect(()=>{
  console.log('use effect ran');
  const storageTodos=JSON.parse(localStorage.getItem("todos"))?? []; 
  setTodos(storageTodos);
}, []);
function changeDisplayedType(e){
  setDisplayedTodosType(e.target.value);
}
function handleAddClick() {
  const newTodo={
    id: uuidv4(),
    title:titleInput,
    details:"",
    isCompleted: false,
  };
  const updatedTodos=[...todos,newTodo];
  setTodos(updatedTodos);
  localStorage.setItem("todos",JSON.stringify(updatedTodos));
  setTitleInput("");
  }

  
  return (
      <Container maxWidth="sm" >
        
         <Card sx={{ minWidth: 275, marginTop: '50px',}}
         style={{maxHeight:"80vh", overflow:"scroll"}}
         >
      <CardContent>
        <Typography variant='h5' gutterBottom sx={{ color: 'text.secondary' }}>
          My Todo List
        </Typography>
        <Divider />
        {/* togglebuttons : */}
        <ToggleButtonGroup
      exclusive
      onChange={changeDisplayedType}
      value={displayedTodosType}
      aria-label="text alignment"
      style={{ marginTop: '10px' }}
    >
      <ToggleButton value="all" >
        All
      </ToggleButton>
      <ToggleButton value="completed" >
        Done
      </ToggleButton>
      <ToggleButton value="non-completed">
        Not Done
      </ToggleButton>
      
    </ToggleButtonGroup>
        
      </CardContent>
        <Divider />
        <CardContent>

        {/* All todos !!!  */}

          {TodosJsx}

        {/* INPUT + ADD BUTTON HEREEE !!! */}
      <Grid container spacing={2}>
        <Grid size={4} sx={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center'}} >
          <Button variant="contained"
           style={{width:"100%",height: "70%",marginTop:"20px"}}
           onClick={() => {handleAddClick()}}
           disabled={titleInput.length==0}
           >
            Add
          </Button>
        </Grid>
        <Grid size={8} sx={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center'}}>
           <TextField id="outlined-basic" label="Title" variant="outlined" value={titleInput} onChange={(e)=>{setTitleInput(e.target.value)}} style={{width:"100%",marginTop:"20px"}}  />
        </Grid>
      </Grid>
 
        </CardContent>
        <Divider />
      
    </Card>

      </Container>
  );
}
