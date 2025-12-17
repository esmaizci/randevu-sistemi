import express from "express"
import {promises as fs} from "fs"

const app = express()

app.use(express.json());
const DB_FILE = "users.json"

const getusers = async() =>{
    try{
        const data = await fs.readFile(DB_FILE, "utf-8")
        return JSON.parse(data)
    }catch(e){
        return []
    }
}

const saveusers = async (users) => {
    await fs.writeFile(DB_FILE, JSON.stringify(users, null,2))
}

app.post("/appointment", async (req, res)=>{
    const {username, date, cost, department} = req.body 
    const users = await getusers()
    if (users.find(u => u.username === username)){
        return res.status(400).json({
            error : "zaten randevu aldiniz"
    })
    }
    
    /*const newuser = {
        id: users.length +1,
        username,
        date,
        department,
        cost
    */

        newUser.id = id
        users.push(newUser)
        await saveusers(users)
    

        res.status(201).json({
        message: "randevu alindi",
        user : newUser
    })

})
    app.get("/appointment/:id", async (req, res)=>{       
        let users = await getusers()
        const id = Number(req.params.id)
        const userindex = users.findIndex(u => u.id === id)
        const user = users[userindex]
        if (!user) {
            return res.status(401).json({
                error : "kullanici bulunamadi"
            })
        }
        users.push(user)

    res.status(200).json({
        user: user
    })

    })

app.get('/appointment', async (req, res)=>{
    const users =  await getusers()
    res.status(200).json({
        message: "success",
        users: users
  
    })

})





app.listen(3000,() => console.log("listen at http://localhost:3000"))