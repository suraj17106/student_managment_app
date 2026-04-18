function StudentList({ students,deleteStudent }) {
    return (
      <div>
        {students.length === 0 ? (
          <p>No students available.</p>
        ) : (
          <ol>
            {students.map((student, index) => (
              <li key={index}>
                {student}
                <button onClick={() => deleteStudent(index)}>Delete</button>
              </li>
            ))}
          </ol>
        )}
      </div>
    );
}
export default StudentList;