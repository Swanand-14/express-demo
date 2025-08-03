import express from 'express'
const app = express()
const port = 3000

app.use(express.json())
//Hey Express! Parse all incoming
//  application/json request bodies 
// automatically, and make them available 
// in req.body.

let teaData = []
let nextId = 1;
app.post('/teas',(req,res)=>{
    const {name,price} = req.body
    const newTea = {id:nextId++,name,price}
    teaData.push(newTea)
    res.status(200).send(newTea)
})
app.get('/teas',(req,res)=>{
    return res.status(200).send(teaData)
})
app.put('/teas/:id',(req,res)=>{
    const {id} = req.params
    const UpdateTea = teaData.find(t=>t.id === parseInt(id))
    if(!UpdateTea){
        return res.status(404).send({error:"Tea not found"})
    }
    const {name,price} = req.body
    UpdateTea.name = name
    UpdateTea.price = price
    res.status(200).send(UpdateTea)


})
app.listen(port,()=>{
    console.log(`Server is running at port : ${port}`)
})