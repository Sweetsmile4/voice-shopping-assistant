import CategoryGrid from "./CategoryGrid";
import React, { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";
import Sidebar from "./Sidebar";


// Icons
import { Menu, Moon, Sun, Trash2, Mic, MicOff } from "lucide-react";

const API = import.meta.env.VITE_API_URL || "http://localhost:4000";

function parseCommand(text) {
  const t = text.toLowerCase();
  let cmd = "add";
  if (/remove|delete/.test(t)) cmd = "remove";

  const qMatch = t.match(/\b(\d+)\b/);
  const qty = qMatch ? parseInt(qMatch[1]) : 1;

  let item = t.replace(/add|buy|remove|delete|please|to my list/g, "")
    .replace(/\b\d+\b/g, "")
    .trim();

  let category = "others";
  if (/milk|cheese/.test(item)) category = "dairy";
  if (/apple|banana/.test(item)) category = "fruits";

  return { cmd, item, qty, category };
}

export default function App() {
  const [list, setList] = useState([]);
  const [listening, setListening] = useState(false);
  const [message, setMessage] = useState("");
  const [darkMode, setDarkMode] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    fetchList();
  }, []);

  useEffect(() => {
    document.body.setAttribute("data-theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  async function fetchList() {
    const res = await axios.get(`${API}/items`);
    setList(res.data);
  }

  async function addItem(name, qty, category) {
    await axios.post(`${API}/items`, { name, qty, category });
    fetchList();
  }

  async function deleteItem(id) {
    await axios.delete(`${API}/items/${id}`);
    fetchList();
  }

  function startListening() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) return;

    const rec = new SpeechRecognition();
    rec.lang = "en-US";
    rec.interimResults = false;

    rec.onresult = (e) => {
      const text = e.results[0][0].transcript;
      setMessage(`Heard: "${text}"`);

      const { cmd, item, qty, category } = parseCommand(text);

      if (cmd === "add") addItem(item, qty, category);
      if (cmd === "remove") {
        const found = list.find((it) => it.name.includes(item));
        if (found) deleteItem(found._id);
      }
    };

    rec.onend = () => setListening(false);
    setListening(true);
    rec.start();
  }

  return (
    <div className="app-container fade-in">

      {/* Sidebar */}
      <Sidebar open={sidebarOpen} toggleSidebar={() => setSidebarOpen(false)} />

      {/* Top Navigation */}
      <div className="top-bar">
        <button className="menu-btn" onClick={() => setSidebarOpen(true)}>
          <Menu size={28} />
        </button>

        <h1 className="title">Voice Assistant</h1>

        <button className="theme-btn" onClick={() => setDarkMode(!darkMode)}>
          {darkMode ? <Sun size={25} /> : <Moon size={25} />}
        </button>
      </div>

      {message && <p className="heard-text">{message}</p>}

      {/* Category Grid */}
      <CategoryGrid onAdd={addItem} />

      {/* Shopping List */}
      <div className="card glass slide-up">
        <h2>Shopping List</h2>

        {list.length === 0 ? (
          <p className="empty">Try saying: “Add milk”.</p>
        ) : (
          <ul className="list">
            {list.map((it) => (
              <li key={it._id} className="list-item glass-item">
                <span>
                  <b>{it.qty}×</b> {it.name}
                </span>

                <button className="remove-btn" onClick={() => deleteItem(it._id)}>
                  <Trash2 size={18} />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* Floating Mic */}
      <button className="mic-float pulse" onClick={startListening}>
        {listening ? <MicOff size={32} /> : <Mic size={32} />}
      </button>
    </div>
  );
}
