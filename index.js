
//Using this file for hosting site..

//1.import json server
const jsonServer = require('json-server')

//import cors
const cors = require("cors");

//2. create an application using json server

const taskManagmentServer= jsonServer.create()

//3.path for the json server

const serverRouter = jsonServer.router('db.json')

//4.json to js parsing using middleware

const middleware= jsonServer.defaults()

//5.port define

const PORT =process.env.PORT || 3000

//6.use middleware & router (request comes 1st in middleware then pass to router)
server.use(cors()); //cors
taskManagmentServer.use(middleware)
taskManagmentServer.use(serverRouter)

//7.server running it gives the message in console

taskManagmentServer.listen(PORT,()=>{

    console.log('Task Managment Server running on port',PORT);
    
})