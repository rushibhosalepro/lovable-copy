"use client";
import Home from "@/components/Home";
import NotFound from "@/components/NotFound";
import Project from "@/components/Project";
import axios from "axios";
import { BrowserRouter, Route, Routes } from "react-router-dom";

axios.defaults.baseURL = import.meta.env.BASE_SERVER_URL!;
export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/projects/:projectId" element={<Project />} />
        {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}
