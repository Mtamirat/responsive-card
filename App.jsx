import { useState, useEffect } from "react";

function App() {
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener("resize", handleResize);

    // Cleanup function removes the event listener when the component unmounts.
    // This prevents memory leaks and unnecessary event listeners from remaining active.
    return () => {
      window.removeEventListener("resize", handleResize);
    };

    // Empty dependency array means this effect runs only once when the component mounts.
    // Without it, the effect would run after every render and repeatedly add event listeners.
  }, []);

  const isMobile = windowSize.width < 768;

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: isMobile ? "#f8d7da" : "#d4edda",
      }}
    >
      <div
        style={{
          padding: "30px",
          borderRadius: "10px",
          backgroundColor: "white",
          boxShadow: "0 4px 10px rgba(0,0,0,0.2)",
          textAlign: "center",
          width: isMobile ? "90%" : "400px",
        }}
      >
        <h1>{isMobile ? "Mobile View" : "Desktop View"}</h1>

        <p>
          <strong>Width:</strong> {windowSize.width}px
        </p>

        <p>
          <strong>Height:</strong> {windowSize.height}px
        </p>
      </div>
    </div>
  );
}

export default App;