const router = require("express").Router();

const posts = require("../../data/posts")

router.get("/",(req,res)=>{
    res.json(posts);
})

router.get("/:id",(req,res)=>{
    const post = posts.find((data)=>{
        return data.id == req.params.id;   
    })
    res.json(post)
    
})

module.exports = router;