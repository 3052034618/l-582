import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Layout from "@/components/Layout";
import Hall from "@/pages/Hall";
import Workshop from "@/pages/Workshop";
import Dungeon from "@/pages/Dungeon";
import League from "@/pages/League";
import Market from "@/pages/Market";
import Guild from "@/pages/Guild";
import Leaderboard from "@/pages/Leaderboard";
import Report from "@/pages/Report";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Hall />} />
          <Route path="/workshop" element={<Workshop />} />
          <Route path="/dungeon" element={<Dungeon />} />
          <Route path="/league" element={<League />} />
          <Route path="/market" element={<Market />} />
          <Route path="/guild" element={<Guild />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route path="/report" element={<Report />} />
        </Route>
      </Routes>
    </Router>
  );
}
