console.log("HEllo");

const express = require('express');
const app = express();
const port = 3000;

//middleware
app.use(express.json())

let userData = [
    {
        id: 1,
        name: 'ali'
    },
    {
        id: 2,
        name: 'Rimsha'
    }
]

//post api
app.post('/createUser',(req , res) =>{
    console.log(req.body);
    userData.push(req.body);
    res.json(
        {
            message: 'post create successfully' ,
            post:req.body
        }
    );
})

//get api
app.get('/user', (req, res) => {
    res.json(
        { 
            status: 'success',data:userData 

        }
    );
})

//update
app.put("/update-user/:id",(req,res)=>{
    console.log(req.params.id);
    let user = userData.find((e) => e.id == req.params.id);
    if(!user){
        res.status(404).json({message:"user not found"})
    }
    else{
        //update
        user.name = req.body.name
        res.json({message:"update user" , data : user})
    }
})

//delete
app.delete("/delete-user/:id" ,(req,res) =>{
        console.log(req.params.id);
    let user = userData.filter((e) => e.id != req.params.id);
    console.log(user);
    userData = user
res.json({message:"user delete" })    

})

app.listen(port, () => {
    console.log('server is Runing ', port);

})