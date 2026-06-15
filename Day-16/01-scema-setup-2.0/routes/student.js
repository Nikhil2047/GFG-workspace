const router = require("express").Router();

const {Student} = require("../models")

router.get("/",(req,res)=>{
    res.send("student route is working")
})

router.get("/students",async(req,res)=>{
    try{
        const student = await Student.find();
        res.json(student)
    }catch(error){
        res.json({msg:error.message})
    }
})


router.post("/add",async(req,res)=>{
    try{
        const student = await Student.create(req.body);
        res.json(student)
    }catch(error){
        res.json({msg:error.message})
    }
})

router.put("/sport-update/:studId",async(req,res)=>{
    try {
        const stud = await Student.findByIdAndUpdate(req.params.studId,{$addToSet:{sports:req.body.name}},{new:true})
        res.json(stud)
    } catch (error) {
        res.json({msg:error.message})
    }
})

router.put("/remove-sport/:studId",async(req,res)=>{
    try {
        const stud = await Student.findByIdAndUpdate(req.params.studId,{$pull:{sports:req.body.name}},{new:true})
        res.json(stud)
    } catch (error) {
        res.json({msg:error.message})
    }
})

router.get("/filter",async(req,res)=>{
    try {
        const data = await Student.find().sort({age:"asc"})

        const stud = data.map((student)=>{
            return{
                name:student.name,
                age:student.age,
                email:student.email,
                _id:student._id
            }
        })
        res.json(stud)
    } catch (error) {
        res.json({msg:error.message})
    }
})



module.exports = router;