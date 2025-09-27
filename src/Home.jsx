import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import { FaPencilAlt, FaTrash, FaEye, FaSortAlphaDown, FaSortAlphaUp } from "react-icons/fa";

const Home = () => {
  const [students, setStudents] = useState([]);
  const [viewStudent, setViewStudent] = useState(null);

  // search / filter / sort states
  const [q, setQ] = useState("");
  const [courseFilter, setCourseFilter] = useState("");
  const [sortByNameAsc, setSortByNameAsc] = useState(true);

  // load from localStorage
  const loadData = () => {
    const data = JSON.parse(localStorage.getItem("students")) || [];
    setStudents(data);
  };

  useEffect(() => {
    loadData();
  }, []);

  // delete
  const trash = (id) => {
    if (confirm("Do you want to delete this record?")) {
      const newData = students.filter((s) => s.id !== id);
      localStorage.setItem("students", JSON.stringify(newData));
      setStudents(newData);
      alert("Deleted successfully");
    }
  };

  // get distinct courses
  const courses = Array.from(new Set(students.map((s) => s.course))).filter(Boolean);

  // filtered & searched list
  const filtered = students
    .filter((s) => {
      if (courseFilter) return s.course === courseFilter;
      return true;
    })
    .filter((s) => {
      if (!q) return true;
      const search = q.toLowerCase();
      return (
        (s.studentName || "").toLowerCase().includes(search) ||
        (s.course || "").toLowerCase().includes(search) ||
        (s.email || "").toLowerCase().includes(search) ||
        (s.contact || "").toLowerCase().includes(search)
      );
    })
    .sort((a, b) => {
      const A = (a.studentName || "").toLowerCase();
      const B = (b.studentName || "").toLowerCase();
      if (A < B) return sortByNameAsc ? -1 : 1;
      if (A > B) return sortByNameAsc ? 1 : -1;
      return 0;
    });

  return (
    <>
      <div className="container mt-4">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h3 className="text-center mb-3"> 🎓 Student Management System </h3>
          <NavLink to="/add-student" className="btn btn-success">
            Add Student
          </NavLink>
        </div>

        <div className="row g-2 mb-3">
          <div className="col-md-5">
            <input
              className="form-control"
              placeholder="Search by name, email, contact, course..."
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
          </div>

          <div className="col-md-3">
            <select
              className="form-select"
              value={courseFilter}
              onChange={(e) => setCourseFilter(e.target.value)}
            >
              <option value="">-- All Courses --</option>
              {courses.map((c, idx) => (
                <option key={idx} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div className="col-md-2 d-flex">
            <button
              className="btn btn-outline-primary me-2"
              onClick={() => setSortByNameAsc((p) => !p)}
            >
              {sortByNameAsc ? <FaSortAlphaDown /> : <FaSortAlphaUp />} Sort
            </button>
            <button
              className="btn btn-outline-secondary"
              onClick={() => {
                setQ("");
                setCourseFilter("");
                setSortByNameAsc(true);
              }}
            >
              Reset
            </button>
          </div>
        </div>

        <div className="table-responsive">
          <table className="table table-striped table-hover align-middle">
            <thead className="table-dark">
              <tr>
                <th>#</th>
                <th>Profile</th>
                <th>Student Name</th>
                <th>Email</th>
                <th>Contact</th>
                <th>Course</th>
                <th>Scholarship</th>
                <th>Fees</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan="9" className="text-center py-4">
                    No records found.
                  </td>
                </tr>
              ) : (
                filtered.map((s, i) => (
                  <tr key={s.id}>
                    <td>{i + 1}</td>
                    <td style={{ width: 80 }}>
                      <img
                        src={s.img || "https://via.placeholder.com/60x60?text=No+Img"}
                        alt="profile"
                        width="60"
                        height="60"
                        style={{ objectFit: "cover", borderRadius: 6 }}
                      />
                    </td>
                    <td>{s.studentName}</td>
                    <td>{s.email}</td>
                    <td>{s.contact}</td>
                    <td>{s.course}</td>
                    <td>{s.scholarship ? `${s.scholarship}%` : "-"}</td>
                    <td>{s.fees ? `₹${s.fees}` : "-"}</td>
                    <td>
                      <button
                        className="btn btn-sm btn-outline-danger me-1"
                        onClick={() => trash(s.id)}
                      >
                        <FaTrash />
                      </button>
                      <NavLink
                        to={`/update-student/${s.id}`}
                        className="btn btn-sm btn-outline-warning me-1"
                      >
                        <FaPencilAlt />
                      </NavLink>
                      <button
                        className="btn btn-sm btn-outline-info"
                        data-bs-toggle="modal"
                        data-bs-target="#viewModal"
                        onClick={() => setViewStudent(s)}
                      >
                        <FaEye />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* View Modal */}
      <div className="modal fade" id="viewModal" tabIndex="-1" aria-hidden="true">
        <div className="modal-dialog modal-dialog-centered modal-lg">
          <div className="modal-content">
            <div className="modal-header bg-info text-white">
              <h5 className="modal-title">Student Details</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
            </div>
            <div className="modal-body">
              {viewStudent ? (
                <table className="table table-bordered">
                  <tbody>
                    <tr><th>Name</th><td>{viewStudent.studentName}</td></tr>
                    <tr><th>Email</th><td>{viewStudent.email}</td></tr>
                    <tr><th>Contact</th><td>{viewStudent.contact}</td></tr>
                    <tr><th>Course</th><td>{viewStudent.course}</td></tr>
                    <tr><th>Fees</th><td>₹{viewStudent.fees}</td></tr>
                    <tr><th>Scholarship</th><td>{viewStudent.scholarship}%</td></tr>
                    <tr><th>Final Fees</th>
                      <td>
                        {viewStudent.scholarship && Number(viewStudent.scholarship) > 0
                          ? `₹${(
                              viewStudent.fees -
                              (viewStudent.fees * viewStudent.scholarship) / 100
                            ).toFixed(2)}`
                          : `₹${viewStudent.fees}`}
                      </td>
                    </tr>
                    <tr>
                      <th>Profile</th>
                      <td>
                        <img
                          src={viewStudent.img || "https://via.placeholder.com/150x150?text=No+Image"}
                          alt="student"
                          width="230"
                          height="230"
                          style={{ objectFit: "cover", borderRadius: 2 }}
                        />
                      </td>
                    </tr>
                  </tbody>
                </table>
              ) : (
                <p>No data available</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
