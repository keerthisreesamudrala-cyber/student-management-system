import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("");
  const [department, setDepartment] = useState("");
  const [year, setYear] = useState("");
  const [section, setSection] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [formData, setFormData] = useState({
    rollNo: "",
    name: "",
    email: "",
    phone: "",
    department: "",
    year: "",
    section: "",
  });

  useEffect(() => {
    setLoading(true);
    setMessage("");
    fetch(
      `https://student-management-system-db7y.onrender.com/students?search=${search}&department=${department}&year=${year}&section=${section}&sort=${sort}&page=${page}&limit=10`,
    )
      .then((response) => {
        return response.json();
      })
      .then((data) => {
        setStudents(data.students);
        setTotalPages(data.totalPages);
        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
        setMessage("Unable to connect to server");
        setLoading(false);
      });
  }, [search, department, year, section, page, sort]);

  const handleEdit = (student) => {
    setEditId(student._id);

    setFormData({
      rollNo: student.rollNo,
      name: student.name,
      email: student.email,
      phone: student.phone,
      department: student.department,
      year: student.year,
      section: student.section,
    });

    setShowForm(true);
  };

  const handleDelete = (id) => {
    fetch(`https://student-management-system-db7y.onrender.com/students/${id}`, {
      method: "DELETE",
    })
      .then((response) => {
        return response.json();
      })
      .then((data) => {
        if (data.success) {
          setStudents(students.filter((student) => student._id !== id));

          setMessage("Student deleted successfully");
        } else {
          setMessage(data.message);
        }
      })
      .catch((error) => {
        console.log(error);
        setMessage("Unable to connect to server");
      });
  };

  return (
    <div className="container">
      <h1>Student Management System</h1>
      <div className="controls">
        <input
          type="text"
          placeholder="Search students"
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
        />

        <select
          value={department}
          onChange={(e) => {
            setDepartment(e.target.value);
            setPage(1);
          }}
        >
          <option value="">All Departments</option>
          <option value="CSE">CSE</option>
          <option value="CSE-AIML">CSE-AIML</option>
          <option value="IT">IT</option>
          <option value="ECE">ECE</option>
          <option value="EEE">EEE</option>
          <option value="MECH">MECH</option>
          <option value="CIVIL">CIVIL</option>
        </select>

        <select
          value={year}
          onChange={(e) => {
            setYear(e.target.value);
            setPage(1);
          }}
        >
          <option value="">All Years</option>
          <option value="1">1st Year</option>
          <option value="2">2nd Year</option>
          <option value="3">3rd Year</option>
          <option value="4">4th Year</option>
        </select>

        <select
          value={section}
          onChange={(e) => {
            setSection(e.target.value);
            setPage(1);
          }}
        >
          <option value="">All Sections</option>
          <option value="A">Section A</option>
          <option value="B">Section B</option>
          <option value="C">Section C</option>
        </select>

        <select
          value={sort}
          onChange={(e) => {
            setSort(e.target.value);
            setPage(1);
          }}
        >
          <option value="">Sort By</option>
          <option value="name">Name A-Z</option>
          <option value="-name">Name Z-A</option>
          <option value="year">Year Low-High</option>
          <option value="-year">Year High-Low</option>
        </select>

        <button onClick={() => setShowForm(!showForm)}>Add Student</button>
      </div>

      {message && <p className="message">{message}</p>}

      {showForm && (
        <form
          onSubmit={(e) => {
            e.preventDefault();

            const studentData = {
              ...formData,
              year: Number(formData.year),
            };

            const url = editId
              ? `https://student-management-system-db7y.onrender.com/students/${editId}`
              : "https://student-management-system-db7y.onrender.com/students";

            const method = editId ? "PUT" : "POST";

            fetch(url, {
              method: method,
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify(studentData),
            })
              .then((response) => {
                return response.json();
              })
              .then((data) => {
                console.log(data);

                if (data.success) {
                  if (editId) {
                    setStudents(
                      students.map((student) =>
                        student._id === editId ? data.student : student,
                      ),
                    );

                    setMessage("Student updated successfully");
                  } else {
                    setStudents([...students, data.student]);
                    setMessage("Student added successfully");
                  }

                  setFormData({
                    rollNo: "",
                    name: "",
                    email: "",
                    phone: "",
                    department: "",
                    year: "",
                    section: "",
                  });

                  setEditId(null);
                  setShowForm(false);
                } else {
                  setMessage(data.message);
                }
              })
              .catch((error) => {
                console.log(error);
                setMessage("Unable to connect to server");
              });
          }}
        >
          <input
            type="text"
            placeholder="Roll No"
            required
            value={formData.rollNo}
            onChange={(e) =>
              setFormData({
                ...formData,
                rollNo: e.target.value,
              })
            }
          />
          <input
            type="text"
            placeholder="Name"
            required
            value={formData.name}
            onChange={(e) =>
              setFormData({
                ...formData,
                name: e.target.value,
              })
            }
          />
          <input
            type="email"
            placeholder="Email"
            required
            value={formData.email}
            onChange={(e) =>
              setFormData({
                ...formData,
                email: e.target.value,
              })
            }
          />
          <input
            type="text"
            placeholder="Phone"
            required
            value={formData.phone}
            onChange={(e) =>
              setFormData({
                ...formData,
                phone: e.target.value,
              })
            }
          />
          <select
            value={formData.department}
            required
            onChange={(e) =>
              setFormData({
                ...formData,
                department: e.target.value,
              })
            }
          >
            <option value="">Select Department</option>
            <option value="CSE">CSE</option>
            <option value="CSE-AIML">CSE-AIML</option>
            <option value="IT">IT</option>
            <option value="ECE">ECE</option>
            <option value="EEE">EEE</option>
            <option value="MECH">MECH</option>
            <option value="CIVIL">CIVIL</option>
          </select>
          <select
            value={formData.year}
            required
            onChange={(e) =>
              setFormData({
                ...formData,
                year: e.target.value,
              })
            }
          >
            <option value="">Select Year</option>
            <option value="1">1st Year</option>
            <option value="2">2nd Year</option>
            <option value="3">3rd Year</option>
            <option value="4">4th Year</option>
          </select>
          <select
            value={formData.section}
            required
            onChange={(e) =>
              setFormData({
                ...formData,
                section: e.target.value,
              })
            }
          >
            <option value="">Select Section</option>
            <option value="A">Section A</option>
            <option value="B">Section B</option>
            <option value="C">Section C</option>
          </select>
          <button type="submit">
            {editId ? "Update Student" : "Add Student"}
          </button>
          <button type="button" onClick={() => setShowForm(false)}>
            Cancel
          </button>
        </form>
      )}
      {loading && <p>Loading students...</p>}
      <table>
        <thead>
          <tr>
            <th>Roll No</th>
            <th>Name</th>
            <th>Department</th>
            <th>Year</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {students.length === 0 ? (
            <tr>
              <td colSpan="5">No students found.</td>
            </tr>
          ) : (
            students.map((student) => (
              <tr key={student._id}>
                <td>{student.rollNo}</td>
                <td>{student.name}</td>
                <td>{student.department}</td>
                <td>{student.year}</td>
                <td>
                  <button onClick={() => handleEdit(student)}>Edit</button>

                  <button
                    onClick={() => {
                      if (
                        window.confirm(
                          "Are you sure you want to delete this student?",
                        )
                      ) {
                        handleDelete(student._id);
                      }
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      <div className="pagination">
        <button onClick={() => setPage(page - 1)} disabled={page === 1}>
          Previous
        </button>

        <span>
          Page {page} of {totalPages}
        </span>

        <button
          onClick={() => setPage(page + 1)}
          disabled={page === totalPages}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default App;
