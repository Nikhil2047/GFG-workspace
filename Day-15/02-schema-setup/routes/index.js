const router = require("express").Router();

const studentRouter = require("./student");
const mentorRouter = require("./mentor");

router.use("/mentor",mentorRouter);
router.use("/student",studentRouter);

module.exports = router;