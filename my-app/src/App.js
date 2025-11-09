import React, { useState, useEffect } from "react";
import Swal from "sweetalert2";
import axios from "axios";
import "bootstrap/dist/css/bootstrap.min.css";
import { Container, Card, Button, Form, Row, Col, ProgressBar } from "react-bootstrap";
import hologram from "./hologram.png/images.png"; 

function App() {
  const [text, setText] = useState("");
  const [color, setColor] = useState("#00ffff");
  const [throttle, setThrottle] = useState(50);
  const [rpm, setRpm] = useState(0);

 
  useEffect(() => {
    const fetchRpm = async () => {
      try {
        const res = await axios.get("http://localhost:8080/api/rpm");
        setRpm(res.data);
      } catch (err) {
        console.error("RPM fetch failed");
      }
    };
    const interval = setInterval(fetchRpm, 2000);
    return () => clearInterval(interval);
  }, []);

  
  const handleDisplay = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:8080/api/display", text, {
        headers: { "Content-Type": "text/plain" },
      });
      Swal.fire({
        icon: "success",
        title: "🌟 Message Sent!",
        text: "Your message has been sent to the Hologram Fan!",
        showConfirmButton: false,
        timer: 2000,
      });
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "⚠️ Connection Failed!",
        text: "Failed to connect to backend. Please check your connection!",
      });
    }
  };

  
  const handleThrottleChange = async (val) => {
    setThrottle(val);
    try {
      await axios.post(
        "http://localhost:8080/api/throttle",
        { throttle: val },
        { headers: { "Content-Type": "application/json" } }
      );
    } catch (err) {
      console.log("Throttle update failed");
    }
  };

  return (
    <div style={styles.bg}>
      <Container className="d-flex justify-content-center align-items-center vh-100">
        <Card style={styles.card}>
          <Card.Body>
            <h2 className="text-center mb-4" style={styles.title}>
              💫 Hologram Fan Controller
            </h2>

            <div className="text-center mb-4">
              <img
                src={hologram}
                alt="Hologram"
                style={styles.hologram}
                className="mb-3"
              />
            </div>

            <Form onSubmit={handleDisplay}>
              <Row className="align-items-center mb-3">
                <Col xs={8}>
                  <Form.Control
                    type="text"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Type hologram text"
                    style={styles.input}
                  />
                </Col>
                <Col xs={4}>
                  <Form.Control
                    type="color"
                    value={color}
                    onChange={(e) => setColor(e.target.value)}
                    style={styles.colorPicker}
                  />
                </Col>
              </Row>

              <Button
                type="submit"
                className="w-100"
                style={styles.button}
              >
                ✨ Display
              </Button>
            </Form>

            <hr style={{ borderColor: "#00ffff" }} />

            <h5 style={{ color: "#aaf9ff" }}>⚙️ Motor Throttle</h5>
            <Form.Range
              value={throttle}
              onChange={(e) => handleThrottleChange(e.target.value)}
              min="0"
              max="100"
              style={{ accentColor: "#00ffff" }}
            />
            <ProgressBar
              now={throttle}
              label={`${throttle}%`}
              variant="info"
              className="mb-3"
            />

            <h5 style={{ color: "#aaf9ff" }}>🔄 Current RPM: <span style={{ color: "#00ffff" }}>{rpm}</span></h5>

            <p className="text-center mt-3" style={styles.note}>
              👋 Type text, pick color, adjust speed — and watch your hologram spin!
            </p>
          </Card.Body>
        </Card>
      </Container>
    </div>
  );
}

// 🎨 Styles
const styles = {
  bg: {
    background: "radial-gradient(circle at center, #0f2027, #203a43, #2c5364)",
    fontFamily: "'Orbitron', sans-serif",
  },
  card: {
    background: "rgba(255,255,255,0.08)",
    border: "1px solid cyan",
    borderRadius: "20px",
    padding: "25px",
    boxShadow: "0 0 25px rgba(0,255,255,0.3)",
    width: "420px",
    backdropFilter: "blur(10px)",
  },
 hologram: {
  width: "220px",
  height: "220px",
  objectFit: "cover",
  filter: "drop-shadow(0 0 15px cyan)",
  animation: "spin 15s linear infinite",
  borderRadius: "25px",
  overflow: "hidden",
  backgroundColor: "#001f2b",
},
  title: {
    color: "white",
    textShadow: "0 0 20px cyan, 0 0 40px #00ffff",
  },
  input: {
    fontSize: "16px",
    borderRadius: "8px",
  },
  colorPicker: {
    width: "100%",
    height: "42px",
    borderRadius: "8px",
    border: "none",
  },
  button: {
    background: "linear-gradient(90deg, #00c6ff, #0072ff)",
    border: "none",
    fontWeight: "bold",
    fontSize: "18px",
    borderRadius: "12px",
    boxShadow: "0 0 15px #00ffff",
  },
  note: {
    fontSize: "15px",
    color: "#aaf9ff",
  },
};


const styleSheet = document.styleSheets[0];
const keyframes = `
  @keyframes spin {
    from { transform: rotateY(0deg); }
    to { transform: rotateY(360deg); }
  }`;
styleSheet.insertRule(keyframes, styleSheet.cssRules.length);

export default App;