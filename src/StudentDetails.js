function StudentDetails({ student }) {
    if (!student) return null;
  
    return (
      <div>
        <h3>Registration Successful</h3>
        <p>Name: {student.name}</p>
        <p>Email: {student.email}</p>
        <p>Course: {student.course}</p>
        <p>Phone: {student.phone}</p>
      </div>
    );
  }
  
  export default StudentDetails;