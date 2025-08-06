// import React from "react";
// // import { Home } from "./pages/Home";
// import { RouterProvider } from "react-router-dom";
// import { router } from "./router";

// const App = () => {
//   return <RouterProvider router={router} />;
// };

// export default App;

import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Home } from "./pages/Home";
import { SuccessPage } from "./pages/SuccessPage";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/success" element={<SuccessPage />} />
      </Routes>
    </Router>
  );
}

export default App;
