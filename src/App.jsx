import React, { useState } from "react";
import ProgressBar from "./components/ProgressBar";

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import OnboardingFlow from "./components/OnboardingFlow";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<OnboardingFlow />} />
      </Routes>
    </Router>
  );
}

export default App;