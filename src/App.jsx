import { Routes, Route } from "react-router-dom";
import AnimatedBackground from "./components/AnimatedBackground";
import MyNavbar from "./components/MyNavbar";
import Home from "./pages/Home";
import Detail from "./pages/Detail";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <>
      <AnimatedBackground />
      <MyNavbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/dettaglio/:lat/:lon" element={<Detail />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}