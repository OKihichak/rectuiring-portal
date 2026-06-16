import { BrowserRouter, Routes, Route } from "react-router-dom";

import ApplicationSuccessPage from "./pages/ApplicationSuccessPage";
import ApplyPage from "./pages/ApplyPage";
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

        <Route
          path="/apply/:slug"
          element={<ApplyPage />}
        />
        <Route
          path="/application-success"
          element={<ApplicationSuccessPage />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;