import {useState} from "react";

function StudentForm({ addStudent }) {
  const [name, setName] = useState("");

  function handleSubmit(e){
    e.preventDefault();
    addStudent(name);
    setName("");
  }

  return (
    <form onSubmit={handleSubmit}>
      Name:<input type="text" placeholder="Enter studentname" value={name} onChange={(e)=>setName(e.target.value)}/>
      <button type="submit">Submit</button>
    </form>
  );
}

export default StudentForm;