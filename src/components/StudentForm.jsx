import { useState } from 'react'

const emptyForm = { name: '', id: '', course: '' }

export default function StudentForm({ onAdd }) {
  const [form, setForm] = useState(emptyForm)
  const [error, setError] = useState('')

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value })
    setError('')
  }

  function handleSubmit(event) {
    event.preventDefault()
    const student = {
      name: form.name.trim(),
      id: form.id.trim(),
      course: form.course.trim(),
    }

    if (!student.name || !student.id || !student.course) {
      setError('Please fill in all fields.')
    } else if (!onAdd(student)) {
      setError(`Student ID ${student.id} already exists.`)
    } else {
      setForm(emptyForm)
    }
  }

  return (
    <form className="panel form" onSubmit={handleSubmit}>
      <h2>Add student</h2>
      <label>
        Name
        <input name="name" value={form.name} onChange={handleChange} />
      </label>
      <label>
        Student ID
        <input name="id" value={form.id} onChange={handleChange} />
      </label>
      <label>
        Course
        <input name="course" value={form.course} onChange={handleChange} />
      </label>
      {error && <p className="error" role="alert">{error}</p>}
      <button type="submit" className="primary">Add student</button>
    </form>
  )
}
