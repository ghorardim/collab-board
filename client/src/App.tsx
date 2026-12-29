import { Routes, Route } from "react-router-dom";
import BoardList from "./pages/BoardList";
import BoardPage from "./pages/BoardPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<BoardList />} />
      <Route path="/board/:id" element={<BoardPage />} />
    </Routes>
  );
}

export default App;