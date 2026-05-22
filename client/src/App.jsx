import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import Navbar       from "@/components/Navbar";
import LandingPage  from "@/pages/LandingPage";
import GeneratePage from "@/pages/GeneratePage";

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 pt-16">
          <Routes>
            <Route path="/"         element={<LandingPage />} />
            <Route path="/generate" element={<GeneratePage />} />
            <Route path="*"         element={<LandingPage />} />
          </Routes>
        </main>
      </div>
      <Toaster
        position="top-right"
        toastOptions={{
          style: { background: "#0f0f1a", color: "#f9fafb", border: "1px solid rgba(255,255,255,0.08)" },
        }}
      />
    </BrowserRouter>
  );
}
