import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const UpdateStudent = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [formData, setFormData] = useState(null);

  useEffect(() => {
    const allStudents = JSON.parse(localStorage.getItem("students")) || [];
    const student = allStudents.find((s) => s.id === Number(id));
    if (student) {
      setFormData(student);
    } else {
      alert("Student not found");
      navigate("/");
    }
  }, [id, navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const allStudents = JSON.parse(localStorage.getItem("students")) || [];
    const updated = allStudents.map((s) =>
      s.id === Number(id) ? { ...formData } : s
    );

    localStorage.setItem("students", JSON.stringify(updated));
    alert("Student updated successfully!");
    navigate("/");
  };

  if (!formData) return <p className="text-center mt-4">Loading...</p>;

  return (
    <div className="container mt-4">
      <div className="card shadow-sm">
        <div className="card-body">
          <h4 className="card-title mb-3">Update Student</h4>
          <form onSubmit={handleSubmit}>
            <div className="row g-2">
              <div className="col-md-6">
                <input name="studentName" value={formData.studentName} onChange={handleChange} required placeholder="Student Name" className="form-control" />
              </div>
              <div className="col-md-6">
                <input name="email" value={formData.email} onChange={handleChange} placeholder="Email ID" className="form-control" type="email" />
              </div>

              <div className="col-md-4">
                <input name="contact" value={formData.contact} onChange={handleChange} placeholder="Contact Number" className="form-control" />
              </div>

              <div className="col-md-4">
                <input name="course" value={formData.course} onChange={handleChange} placeholder="Course / Department" className="form-control" required />
              </div>

              <div className="col-md-2">
                <input name="scholarship" value={formData.scholarship} onChange={handleChange} placeholder="Scholarship (%)" className="form-control" type="number" />
              </div>

              <div className="col-md-2">
                <input name="fees" value={formData.fees} onChange={handleChange} placeholder="Fees" className="form-control" type="number" />
              </div>

              <div className="col-12">
                <input name="img" value={formData.img} onChange={handleChange} placeholder="Profile Image URL" className="form-control" />
              </div>

              <div className="col-12 d-flex gap-2">
                <button className="btn btn-primary">Update</button>
                <button type="button" className="btn btn-secondary" onClick={() => navigate(-1)}>Cancel</button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default UpdateStudent;
