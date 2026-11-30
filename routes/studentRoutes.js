const express = require("express");

const router = express.Router();

const {
    getStudents,
    getStudentsById,
    postStudents,
    putStudents,
    deleteStudents } = require("../controllers/studentController");

router.get("/students",getStudents);
router.get("/students/:id",getStudentsById);
router.post("/students",postStudents);
router.put("/students/:id",putStudents);
router.delete("/students/:id",deleteStudents);

module.exports = router