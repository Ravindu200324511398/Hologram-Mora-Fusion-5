import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";
import axios from "axios";
import hologram from "./hologram.png/images.jpeg"; 

function App() {
  const [text, setText] = useState("");
  const [color, setColor] = useState("#00ffff");

  
  useEffect(() => {
    const styleSheet = document.createElement("style");
    styleSheet.innerHTML = `
      @keyframes spin {
        from { transform: rotateY(0deg); }
        to { transform: rotateY(360deg); }
      }
    `;
    document.head.appendChild(styleSheet);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:8080/api/display", text, {
        headers: { "Content-Type": "text/plain" },
      });

      Swal.fire({
        icon: "success",
        title: "🌟 Message Sent!",
        text: "Your message has been sent to the Hologram Fan successfully!",
        background: "#0f2027",
        color: "#00ffff",
        showConfirmButton: false,
        timer: 2000,
      });
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "⚠️ Connection Failed!",
        text: "Failed to connect to backend. Please check your connection!",
        background: "#1a1a1a",
        color: "#ff6666",
      });
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>💫 Hologram Fan Controller</h1>

      <div style={styles.card}>
        <img src={hologram} alt="Hologram" style={styles.hologramImage} />

        <form onSubmit={handleSubmit} style={styles.form}>
          {/* 🔹 Input + Color Picker Row */}
          <div style={styles.inputRow}>
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Type your hologram text"
              style={styles.input}
            />
            <input
              type="color"
              value={color}
              onChange={(e) => setColor(e.target.value)}
              style={styles.colorPicker}
            />
          </div>

          {/* 🔹 Display Button */}
          <button type="submit" style={styles.button}>
            Display
          </button>
        </form>

        <p style={styles.note}>👋 Type text, choose color, and press Display</p>
      </div>
    </div>
  );
}

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    textAlign: "center",
    background: "radial-gradient(circle at center, #0f2027, #203a43, #2c5364)",
    color: "white",
    height: "100vh",
    overflow: "hidden",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "'Orbitron', sans-serif",
  },
  title: {
    fontSize: "2.5em",
    textShadow: "0 0 20px cyan, 0 0 40px #00ffff",
    marginBottom: "20px",
  },
  card: {
    background: "rgba(255, 255, 255, 0.08)",
    borderRadius: "20px",
    padding: "30px",
    boxShadow: "0 0 30px rgba(0,255,255,0.3)",
    width: "380px",
    backdropFilter: "blur(10px)",
  },
  hologramImage: {
    width: "220px",
    height: "220px",
    objectFit: "contain",
    animation: "spin 8s linear infinite",
    filter: "drop-shadow(0 0 15px cyan)",
  },
  form: { marginTop: "20px" },

  
  inputRow: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "10px",
    marginBottom: "15px",
  },
  input: {
    padding: "12px 15px",
    borderRadius: "8px",
    border: "none",
    fontSize: "18px",
    width: "70%",
    outline: "none",
  },
  colorPicker: {
    height: "42px",
    width: "50px",
    borderRadius: "6px",
    border: "none",
    cursor: "pointer",
  },
  button: {
    padding: "12px 20px",
    background: "linear-gradient(90deg, #00c6ff, #0072ff)",
    border: "none",
    borderRadius: "10px",
    color: "white",
    fontWeight: "bold",
    cursor: "pointer",
    width: "80%",
    boxShadow: "0 0 15px #00ffff",
    transition: "0.3s ease-in-out",
  },
  note: {
    marginTop: "20px",
    fontSize: "16px",
    color: "#aaf9ff",
  },
};

export default App;