import { BrowserRouter, Routes, Route } from "react-router-dom";

import HomePage from "./pages/HomePage";
import JobDetailsPage from "./pages/JobDetailsPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />

        <Route
          path="/jobs/:slug"
          element={<JobDetailsPage />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;