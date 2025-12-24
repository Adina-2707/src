import React from 'react';
import { Link } from 'react-router-dom';

function StudentCard({ student }) {
  return (
    <Link to={`/students/${student.id}`} style={{ textDecoration: 'none' }}>
      <div className="card h-100 shadow-sm mb-3" style={{ cursor: 'pointer' }}>
        <img
          src={student.image}
          alt={student.fullName}
          className="card-img-top"
          style={{ height: '200px', objectFit: 'cover' }}
        />
        <div className="card-body">
          <h5 className="card-title">{student.fullName}</h5>
          <p className="card-text">
            <strong>Группа:</strong> {student.group}
          </p>
          <p className="card-text">
            <strong>Курс:</strong> {student.year}
          </p>
          <p className="card-text">
            <strong>GPA:</strong> {student.gpa}
          </p>
        </div>
      </div>
    </Link>
  );
}

export default StudentCard;
