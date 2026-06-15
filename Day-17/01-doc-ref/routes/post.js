const router = require("express").Router();

const mongoose = require("mongoose")

const Post = require("../Models/Post")

router.get("/",(req,res)=>{
    res.send("Post rote is working")
})

router.get("/posts",async (req,res)=>{
    try {
        const user = await Post.find();
        res.json(user)
    } catch (error) {
        res.json({msg:error.message})
    }
})

router.post("/addPost",async (req,res)=>{
    try {
        const newUser = await Post.create(req.body);
        res.json(newUser);
    } catch (error) {
        res.json({msg:error.message})
    }
})

router.put("/add-likes",async (req,res)=>{
    try {
        const post = await Post.findByIdAndUpdate(req.body.postId,{$addToSet:{likes:req.body.userId}},{new:true})
        res.json(post)
    } catch (error) {
        res.json({msg:error.message})
    }
})

router.get("/:postId",async(req,res)=>{
    try {
        const post = await Post.findById(req.params.postId);
        res.json(post)
    } catch (error) {
        res.json({msg:error.message})
    }
})

router.get("/posts/:postId",async (req,res)=>{
    try {
        const post = await Post.findById(req.params.postId)
        .populate("user","name imageUrl")
        .select("-updatedAt")
        
        const likesCount = await Post.aggregate([
            {$match:{_id: new mongoose.Types.ObjectId(req.params.postId)}},
            {$project:{likeCount:{ $size:"$likes"}}}
        ])
        res.json({...post.toObject(),likesCount:likesCount[0]?.likeCount || 0})
    } catch (error) {
        res.json({msg:error.message})
    }
})


module.exports = router