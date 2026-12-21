import { Navigate, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Error from "./pages/Error";

function App() {
  return (
    <Routes>
      <Route path="/portfolio" element={<Home />} />
      <Route path="/portfolio/" element={<Home />} />
      <Route path="/portfolio/projects" element={<Navigate to="/portfolio/#projects" replace />} />
      <Route
        path="/portfolio/experience"
        element={<Navigate to="/portfolio/" replace />}
      />
      <Route path="/portfolio/*" element={<Error />} />
    </Routes>
  );
}

export default App;
