import { useState } from "react";

function App() {
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });
  const [accepted, setAccepted] = useState(false);

  function moveNoButton() {
    const x = Math.random() * 300 - 150;
    const y = Math.random() * 300 - 150;

    setNoPosition({ x, y });
  }

  return (
    <div style={styles.container}>
      {!accepted ? (
        <>
          <h1>May I be your Valentine?</h1>

          <div style={styles.buttonContainer}>
            <button style={styles.yesButton} onClick={() => setAccepted(true)}>
              Yes
            </button>

            <button
              style={{
                ...styles.noButton,
                transform: `translate(${noPosition.x}px, ${noPosition.y}px)`,
              }}
              onMouseEnter={moveNoButton}
            >
              No
            </button>
          </div>
        </>
      ) : (
        <>
          <h1>GOOD CHOICE ! (i left you no option)</h1>
          <img src="/rarityskull.jpg" alt="Valentine" style={styles.image} />
          <h1>I love you so much my beatiful wife.<h1>
             </h1>The Rarity skull panda also says you made the right choice!</h1>
        </>
      )}
    </div>
  );
}

export default App;

const styles: Record<string, React.CSSProperties> = {
  container: {
  width: "100vw",
  height: "100vh",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  textAlign: "center",
  background: "linear-gradient(to bottom right, #ffdde1, #ee9ca7)",
  fontFamily: "sans-serif",
},

  buttonContainer: {
  position: "relative",
  width: "300px",
  height: "150px",
  marginTop: "30px",
},

  yesButton: {
    padding: "24px 50px",
    fontSize: "45px",
    marginRight: "20px",
    cursor: "pointer",
    backgroundColor: "#ff4d6d",
    color: "white",
    border: "none",
    borderRadius: "8px",
  },
  noButton: {
    padding: "12px 24px",
    fontSize: "18px",
    cursor: "pointer",
    position: "absolute",
    backgroundColor: "#999",
    color: "white",
    border: "none",
    borderRadius: "8px",
  },
  image: {
    width: "300px",
    marginTop: "20px",
    borderRadius: "12px",
  },
};
