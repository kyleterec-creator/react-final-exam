import { useState } from 'react'
import StudentForm from './components/StudentForm.jsx'
import StudentList from './components/StudentList.jsx'

export default function App() {
  const [students, setStudents] = useState([])

  // Returns false if the Student ID is already used
  function addStudent(student) {
    const exists = students.some(
      (s) => s.id.toLowerCase() === student.id.toLowerCase(),
    )
    if (exists) return false
    setStudents([...students, student])
    return true
  }

  function deleteStudent(id) {
    setStudents(students.filter((s) => s.id !== id))
  }

  function clearStudents() {
    if (window.confirm('Delete all student records?')) {
      setStudents([])
    }
  }

  return (
    <>
      <header className="header">
        <h1>Student Information System</h1>
        <p>Add and manage student records.</p>
      </header>
      <main className="container">
        <StudentForm onAdd={addStudent} />
        <StudentList
          students={students}
          onDelete={deleteStudent}
          onClear={clearStudents}
        />
      </main>
    </>
  )
}
