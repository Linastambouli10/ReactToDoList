import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import CheckIcon from '@mui/icons-material/Check';
import DeleteIcon from '@mui/icons-material/Delete';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import IconButton from '@mui/material/IconButton';
// dialog
import Dialog from '@mui/material/Dialog';
import Button from '@mui/material/Button';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import TextField from '@mui/material/TextField';
import { useContext } from 'react';
import { useState } from 'react';
import { TodosContext } from './contexts/TodosContexts';

export default function Todo({todo}) {
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [showUpdateDialog, setShowUpdateDialog] = useState(false);
  const [updatedTodo,setUpdatedTodo]=useState({title:todo.title,details:todo.details});
  const {todos, setTodos} = useContext(TodosContext);
  function handleCheckClick() {
    const updatedTodos = todos.map((t) => {
      if(t.id === todo.id) {
       t.isCompleted = !t.isCompleted;
      }
      return t;
    });
    setTodos(updatedTodos);
    localStorage.setItem("todos",JSON.stringify(updatedTodos))
  }
  // deleting a todo
  function handleDeleteConfirm() {
    const updatedTodos = todos.filter((t)=>{
      if(t.id === todo.id){
        return false;
        // this doesn't let it show if it is the one that was clicked on
      }
      else{
        return true;
      }
    })
    setTodos(updatedTodos);
    localStorage.setItem("todos",JSON.stringify(updatedTodos))
  }
  function handleDeleteClick() {
    setShowDeleteDialog(true);
  }
  function handleDeleteDialogClose() {
    setShowDeleteDialog(false);
  }
  // updating todos
  function handleUpdateClose() {
    setShowUpdateDialog(false);
  }
  function handleUpdateConfirm() {
    const updatedTodos = todos.map((t)=> {
      if(t.id == todo.id) {
        return{...t,title:updatedTodo.title, details: updatedTodo.details};
        // this will change if its the same one we clicked on
      }else{
          return t;
        
      }
    });
    setTodos(updatedTodos);
    localStorage.setItem("todos",JSON.stringify(updatedTodos))
    setShowUpdateDialog(false);
  }
  function handleUpdateClick() {
    setShowUpdateDialog(true);
  }
  return (
    <div>
      {/* Delete dialog */}
      <Dialog
        open={showDeleteDialog}
        onClose={handleDeleteDialogClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">
          {"Are you sure to delete this Todo?"}
        </DialogTitle>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            You can not step back this action.
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDeleteDialogClose}>Cancel</Button>
          <Button autoFocus onClick={handleDeleteConfirm}>
            Confirm
          </Button>
        </DialogActions>
      </Dialog>
      {/* Editing the dialog */}
      <Dialog
        open={showUpdateDialog}
        onClose={handleUpdateClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogTitle id="alert-dialog-title">
          {"Update Todo"}
        </DialogTitle>
        <DialogContent>
          <TextField
              autoFocus
              margin="dense"
              id="name"
              label="Todo's Title"
              fullWidth
              variant="standard"
              value={updatedTodo.title}
              onChange={(e)=>{setUpdatedTodo({...updatedTodo,title:e.target.value})}}
            />
            <TextField
              autoFocus
              margin="dense"
              id="name"
              label="Details"
              fullWidth
              variant="standard"
              value={updatedTodo.details}
              onChange={(e)=>{setUpdatedTodo({...updatedTodo,details:e.target.value})}}
            />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleUpdateClose}>Cancel</Button>
          <Button autoFocus onClick={handleUpdateConfirm}>
            Update
          </Button>
        </DialogActions>
      </Dialog>
    {/* ////////////:: */}
    <Card  className='todoCard'
    sx={{ minWidth: 275, background : "#283593" , color: "white", marginTop: '10px' }}>
      <CardContent>
        
      <Grid container spacing={2}>
        <Grid size={8} >
          <Typography variant='h5'  sx={{textAlign: 'left'}}>
              {todo.title}
          </Typography>
          <Typography variant='h6'   sx={{textAlign: 'left', color: 'lightgrey'}}>
            {todo.details}
          </Typography>
        </Grid>
        <Grid size={4} sx={{display: 'flex', justifyContent: 'center', alignItems: 'center',gap: '5px'}}>
          {/* Delete icon Button !! */}
          <IconButton 
          className= "iconButtons" onClick={()=>{handleDeleteClick()}}
           aria-label="delete" style={{ background: 'white', color:" #d32f2f " , border : "solid #d32f2f 3px" }}>
            <DeleteIcon />
          </IconButton>

          {/* Edit icon Button !! */}
          <IconButton 
          onClick={handleUpdateClick}
          className= "iconButtons" aria-label="edit" style={{ background: 'white',color:" #1769aa " , border : "solid #1769aa 3px" }}>
            <EditOutlinedIcon />
          </IconButton>


          {/* Check icon Button !! */}

          <IconButton onClick={()=>{
            handleCheckClick()
            }} 
            className= "iconButtons" 
            aria-label="done" 
            style={{ 
             background: todo.isCompleted ? "#8bc34a" : "white",
             color: todo.isCompleted? "white" : "#8bc34a " ,
             border : "solid #8bc34a 3px" }}>
            <CheckIcon />
          </IconButton>
        </Grid>
      </Grid>
        </CardContent>

    </Card>
    </div>
  ); 
}
