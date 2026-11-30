const Student = require("../models/Student");

const getStudents = async (req, res) => {
  try {
    const query = {};

    // Search
    if (req.query.search) {
      query.name = {
        $regex: req.query.search,
        $options: "i",
      };
    }

    // Filters
    if (req.query.department) {
      query.department = req.query.department;
    }

    if (req.query.year) {
      query.year = req.query.year;
    }

    if (req.query.section) {
      query.section = req.query.section;
    }

    //pagination
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 10;
    if (page < 1) {
      return res.status(400).json({
        success: false,
        message: "Page must be at least 1",
      });
    }
    if (limit < 1 || limit > 50) {
      return res.status(400).json({
        success: false,
        message: "Limit must be between 1 and 50",
      });
    }
    const skip = (page - 1) * limit;

    const total = await Student.countDocuments(query);
    const totalPages = Math.max(1,Math.ceil(total / limit));

    let students = Student.find(query);

    // Sorting
    if (req.query.sort) {
      if (req.query.sort === "name") {
        students = students
          .collation({
            locale: "en",
            strength: 2,
          })
          .sort("name");
      } else if (req.query.sort === "-name") {
        students = students
          .collation({
            locale: "en",
            strength: 2,
          })
          .sort("-name");
      } else {
        students = students.sort(req.query.sort);
      }
    }

    students = students.skip(skip).limit(limit);

    students = await students;

    res.status(200).json({
      success: true,
      count: total,
      page,
      totalPages,
      students,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getStudentsById = async (req, res) => {
  try {
    const student = await Student.findById(req.params.id);

    if (!student) {
      return res.status(404).json({
        success: false,
        message: "student not found",
      });
    }
    res.status(200).json({
      success: true,
      message: "student found successfullly",
      student: student,
    });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid student ID",
      });
    }
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const postStudents = async (req, res) => {
  try {
    const student = await Student.create(req.body);
    res.status(201).json({
      message: "student created successfully",
      success: true,
      student: student,
    });
  } catch (error) {
    if (error.name == "ValidationError") {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: "Roll number or email already exists",
      });
    }
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const putStudents = async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(req.params.id, req.body, {
      returnDocument: "after",
      runValidators: true,
    });
    if (!student) {
      return res.status(404).json({
        success: false,
        message: "student not found",
      });
    }
    res.status(200).json({
      message: "student updated successfully",
      success: true,
      student: student,
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({
        success: false,
        message: error.message,
      });
    }
    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid student ID",
      });
    }
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const deleteStudents = async (req, res) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);
    if (!student) {
      return res.status(404).json({
        success: false,
        message: "student not found",
      });
    }
    res.status(200).json({
      message: "student deleted successfully",
      success: true,
      student,
    });
  } catch (error) {
    if (error.name === "CastError") {
      return res.status(400).json({
        success: false,
        message: "Invalid ID",
      });
    }
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getStudents,
  getStudentsById,
  postStudents,
  putStudents,
  deleteStudents,
};
