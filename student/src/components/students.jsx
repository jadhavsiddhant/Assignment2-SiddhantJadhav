import React, { useState } from "react";

const List = () => {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [course, setCourse] = useState("");

  const addStudent = () => {
    if (name && age && course) {
      setStudents([...students, { name, age, course }]);
      setName("");
      setAge("");
      setCourse("");
    }
  };

  return (
    <>
      <h2>Student List</h2>

      <input
        type="text"
        placeholder="Enter name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="number"
        placeholder="Enter age"
        value={age}
        onChange={(e) => setAge(e.target.value)}
      />
      <input
        type="text"
        placeholder="Enter course"
        value={course}
        onChange={(e) => setCourse(e.target.value)}
      />
      <button onClick={addStudent}>Add</button>

      <ul>
        {students.map((student, index) => (
          <li key={index}>
            {student.name} ({student.age}) - {student.course}
          </li>
        ))}
      </ul>
    </>
  );
};

export default List;
