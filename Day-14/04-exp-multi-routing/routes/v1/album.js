const router = require("express").Router();

const albums = require("../../data/album")

router.get("/",(req,res)=>{
    res.json(albums);
})


module.exports = router;