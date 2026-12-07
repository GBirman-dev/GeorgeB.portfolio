import { useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router";
import HomePage from "./HomePage";
import CasePage from "./CasePage";
import { CursorLabel } from "./components/CursorLabel";
import { meta, homeMeta } from "../content/meta";

function ScrollManager() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const [title, description] = meta[pathname.replace("/project/", "")] ?? homeMeta;
    document.title = title;
    document.querySelector('meta[name="description"]')?.setAttribute("content", description);
    const el = hash && document.getElementById(hash.slice(1));
    if (el) el.scrollIntoView();
    else window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <CursorLabel />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/project/:slug" element={<CasePage />} />
      </Routes>
    </BrowserRouter>
  );
}
