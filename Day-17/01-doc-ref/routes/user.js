const router = require("express").Router()

const User = require("../Models/User")

router.get("/",(req,res)=>{
    res.send("User rote is working")
})

router.get("/users",async (req,res)=>{
    try {
        const user = await User.find();
        res.json(user)
    } catch (error) {
        res.json({msg:error.message})
    }
})

router.post("/add",async (req,res)=>{
    try {
        const newUser = await User.create(req.body);
        res.json(newUser);
    } catch (error) {
        res.json({msg:error.message})
    }
})



module.exports = router;