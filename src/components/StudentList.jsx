export default function StudentList({ students, onDelete, onClear }) {
  return (
    <section className="panel">
      <div className="list-header">
        <h2>Student records ({students.length})</h2>
        <button className="danger" onClick={onClear} disabled={students.length === 0}>
          Clear all
        </button>
      </div>

      {students.length === 0 ? (
        <p className="empty">No records yet. Add a student to get started.</p>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Student ID</th>
                <th>Course</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student.id}>
                  <td>{student.name}</td>
                  <td>{student.id}</td>
                  <td>{student.course}</td>
                  <td>
                    <button className="danger" onClick={() => onDelete(student.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}
