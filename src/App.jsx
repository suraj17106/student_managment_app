import {useState} from 'react';
import StudentForm from './components/StudentForm';
import StudentList from './components/StudentList';

function App() {
  const [students, setStudents] = useState([]);  

  function addStudent(student) {
    if (student.name === "") return;  
    setStudents([...students, student]);
  }


  function deleteStudent(index) {
    const newList = students.filter((_, i) => i !== index);
    setStudents(newList);
  }

  return (
    <div>
      <h1>Student Management App</h1>
      <StudentForm addStudent={addStudent} />
      <StudentList students={students} deleteStudent={deleteStudent} />
    </div>
  );
}

export default App;