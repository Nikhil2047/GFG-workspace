const router = require("express").Router();

const {User} = require("../models");

router.get("/",(req,res)=>{
    res.send("Users route is working");
})

router.get("/users",async(req,res)=>{
    const users = await User.find();
    res.json(users);
})

router.get("/users/:id",async(req,res)=>{
    const user = await User.findById(req.params.id);
    res.json(user);
})

router.post("/add",async(req,res)=>{
    try {
        const user = await User.create(req.body);
        res.json(user)
    } catch (error) {
        res.json({msg:error.message})
    }
})

router.put("/update/:id",async (req,res)=>{
    try {
        const {name,age,role} = (req.body);
        if(req.body.email){
            return res.json("You can't edit existing email")
        }
        const newData = await User.findByIdAndUpdate(req.params.id,{name,age,role},{new:true})
        res.json(newData)
    } catch (error) {
        res.json({msg:error.message})
    }
})

router.delete("/delete/:id",async(req,res)=>{
    await User.findByIdAndDelete(req.params.id)
    res.json({msg:"Data deleted"})
})

router.use((req,res)=>{
    res.send("404 Page is not found")
})

module.exports = router;

