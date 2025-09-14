import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import Tv from "./components/Tv";
import History from "./components/history";
function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/:show" element={<Home />} />
          <Route path="/tv" element={<Tv />} />
          <Route path="/tv/:show" element={<Tv />} />
          <Route path="/history" element={<History />} />
          <Route path="/history/:keyword" element={<History />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
