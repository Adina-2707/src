import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { students } from '../data/students';

function StudentDetail() {
  const { id } = useParams();
  const student = students.find((s) => s.id === parseInt(id));

  if (!student) {
    return (
      <div className="alert alert-danger" role="alert">
        <h4 className="alert-heading">Студент не найден</h4>
        <p>Студент с ID {id} не существует в каталоге.</p>
        <Link to="/" className="btn btn-primary mt-3">
          Вернуться к списку
        </Link>
      </div>
    );
  }

  return (
    <div className="row justify-content-center mb-5">
      <div className="col-md-8">
        <div className="card shadow-lg">
          <img
            src={student.image}
            alt={student.fullName}
            className="card-img-top img-fluid"
            style={{ maxHeight: '400px', objectFit: 'cover' }}
          />
          <div className="card-body">
            <h2 className="card-title mb-4">{student.fullName}</h2>
            
            <div className="row mb-3">
              <div className="col-md-6">
                <p className="mb-3">
                  <strong>ID:</strong> {student.id}
                </p>
                <p className="mb-3">
                  <strong>ФИО:</strong> {student.fullName}
                </p>
                <p className="mb-3">
                  <strong>Группа:</strong> {student.group}
                </p>
              </div>
              <div className="col-md-6">
                <p className="mb-3">
                  <strong>Курс:</strong> {student.year}
                </p>
                <p className="mb-3">
                  <strong>GPA:</strong> {student.gpa}
                </p>
              </div>
            </div>

            <div className="d-flex gap-2 mt-4">
              <Link to="/" className="btn btn-primary">
                Вернуться к списку
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default StudentDetail;
