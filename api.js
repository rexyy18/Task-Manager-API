require('dotenv').config()
const express = require('express')
const app = express()

app.use(express.json())
let tasks =[
    {id : 1 ,title : "Home chores",description : "Wash my stuff", pending : false} ,
    {id : 2 ,title : "School work",description : "Do math 122 assignment", pending : false},
    {id : 3 ,title : "Church work",description : "Propose to my pastor's girl daughter", pending: true},
]

//
app.get('/' , (req , res) => {
    res.json({
        message : "Welcome to Task Manager API" ,
        version : "1.0"
    })
});


app.get('/tasks/active' , (req , res) =>{
    const pendingTasks = tasks.filter((t) => t.pending)
    res.send(pendingTasks)
});

app.get('/tasks/completed' , (req , res) => {
    const completedTasks = tasks.filter((v) => !v.pending)
    res.send(completedTasks)
});

//GET A SINGLE TASK
app.get('/tasks/:id' , (req , res) =>{
    const Id = parseInt(req.params.id)
    const task = tasks.find((v) => v.id === Id)
    if(!task) return res.status(404).json({message : ` Not found Task ID ${Id}`})
    res.status(200).send(task)
});
// GET ALL TASKS
app.get('/tasks' , (req , res) => {
    res.send(tasks)
});

//CREATE NEW TASKS
app.post('/tasks', (req, res) => {
  const {title , description, pending} = req.body;
  if (!title || !description || pending === undefined) return res.status(400).json({message: "Missing fields"})
  const newTasks = { id: tasks.length + 1, title , description , pending }; // Auto-ID
  tasks.push(newTasks);
  res.status(201).json(newTasks); 
});


app.patch('/tasks/:id', (req, res) => {
  const task = tasks.find((t) => t.id === parseInt(req.params.id));
  if (!task) return res.status(404).json({ message: 'Todo not found' });
  Object.assign(task , req.body);
  res.status(200).json(task);
});

app.delete('/tasks/:id' , (req , res) => {
    const Id = parseInt(req.params.id);
    const intialLength = tasks.length;
    tasks = tasks.filter((t) => t.id !== Id)
    if (tasks.length === intialLength)
        return res.status(404).json({error :" Not found"})
    res.status(204).send()
})


app.use((err , req , res , next) =>{
    res.status(500).json({error : "Server error!"})
})



const PORT = process.env.PORT || 5000
app.listen(5000 , () =>{
    console.log(`API running at Port ${PORT}`)
})