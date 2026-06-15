const router = require("express").Router();
const albumRouter = require("./album")
const commenstRouter = require("./comments")
const photosRouter = require("./photos")
const postsRouter = require("./posts")
const tososRouter = require("./todos")
const usersRouter = require("./users")

router.use("/albums",albumRouter);
router.use("/comments",commenstRouter);
router.use("/photos",photosRouter);
router.use("/posts",postsRouter);
router.use("/todos",tososRouter);
router.use("/users",usersRouter);

module.exports = router