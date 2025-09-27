import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./Home";
import AddStudent from "./AddStudent";
import UpdateStudent from "./UpdateStudent";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/add-student" element={<AddStudent />} />
        <Route path="/update-student/:id" element={<UpdateStudent />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
