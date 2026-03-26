import { useState } from "react";
import RegistrationForm from "./RegistrationForm";
import StudentDetails from "./StudentDetails";

function App() {
  const [submittedData, setSubmittedData] = useState(null);

  return (
    <div>
      <h1>Student Registration</h1>

      <RegistrationForm onSubmit={setSubmittedData} />
      <StudentDetails student={submittedData} />
    </div>
  );
}

export default App;