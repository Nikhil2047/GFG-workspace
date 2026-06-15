const router = require("express").Router()

const userRouter = require("../routes/user")

const postRouter = require("../routes/post")

router.use("/users",userRouter);
router.use("/posts",postRouter);

module.exports = router;
