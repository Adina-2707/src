import React, { useState } from 'react';
import { students } from '../data/students';
import StudentCard from './StudentCard';

function StudentList() {
  const [displayCount, setDisplayCount] = useState(10);

  const visibleStudents = students.slice(0, displayCount);

  const handleLoadMore = () => {
    setDisplayCount(20);
  };

  return (
    <div>
      <h1 className="mb-4">Каталог студентов</h1>
      
      <div className="container-fluid">
        <div className="row">
          {visibleStudents.map((student) => (
            <div key={student.id} className="col-md-4 col-sm-6 col-12">
              <StudentCard student={student} />
            </div>
          ))}
        </div>
      </div>

      {displayCount < students.length && (
        <div className="d-flex justify-content-center mt-4">
          <button
            className="btn btn-primary btn-lg"
            onClick={handleLoadMore}
          >
            Посмотреть больше
          </button>
        </div>
      )}
    </div>
  );
}

export default StudentList;
