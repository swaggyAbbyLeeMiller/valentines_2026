import React, { useState } from 'react';
import { useEffect } from 'react';

function App() {
  const [yesScale, setYesScale] = useState(1);
  const [noScale, setNoScale] = useState(1);
  const [accepted, setAccepted] = useState(false);
  const [message, setMessage] = useState('');

  function handleNoClick() {
    setYesScale((prev) => Math.min(prev + 0.4, 20));
    setNoScale((prev) => Math.max(prev - 0.15, 0.2));
  }

  useEffect(() => {
    if (yesScale >= 20 && yesScale <= 4) {
    setMessage("You're running out of options HAHAHAHAHA");
  } else if (yesScale > 4 && yesScale < 7) {
    setMessage('GIRLLLLL press yes OR ELSE IM GONNA STAB YOU');
  } else if (yesScale > 7) {
    setMessage('LAST CHANCE TO PRESS YES OR ELSE ILL SOB MY BRAINS OUT');
  } else {
    setMessage('');
  }
}, [yesScale]);

  return (
    <div style={styles.container}>
      {!accepted ? (
        <>
          <h1>May I be your Valentine? please please please please please</h1>
          <img src="/kneesBegging.png" alt="Valentine" style={styles.image} />
          {message && <p style={styles.tauntMessage}>{message}</p>}
          <div style={styles.buttonContainer}>
            <button
              style={{
                ...styles.yesButton,
                transform: `scale(${yesScale})`,
              }}
              onClick={() => setAccepted(true)}
            >
              Yes
            </button>
            <button
              style={{
                ...styles.noButton,
                transform: `scale(${noScale})`,
              }}
              onClick={handleNoClick}
            >
              No
            </button>
            {message && (
    <div style={styles.messageOverlay}>
      {message}
    </div>)}
          </div>
        </>
      ) : (
        <>
          <h1>GOOD CHOICE! (I left you no option)</h1>
          <img src="/rarityskull.jpg" alt="Valentine" style={styles.image} />
          <h1>I love you so much my beautiful wife.</h1>
          <h1>The Rarity skull panda also says you made the right choice!</h1>
        </>
      )}
    </div>
  );
}

export default App;

const styles: { [key: string]: React.CSSProperties } = {
  container: {
    width: '100vw',
    height: '100vh',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center',
    background: 'linear-gradient(to bottom right, #ffdde1, #ee9ca7)',
    fontFamily: 'sans-serif',
  },
  buttonContainer: {
    position: 'relative',
    width: '320px',
    height: '160px',
    marginTop: '30px',
  },

  tauntMessage: {
    marginTop: '10px',
    fontSize: '1.2rem',
    color: '#7a0022',
    fontStyle: 'italic',
    transition: 'opacity 0.4s ease',
  },
  yesButton: {
    padding: '24px 50px',
    fontSize: '45px',
    marginRight: '20px',
    cursor: 'pointer',
    backgroundColor: '#ff4d6d',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
  },
  noButton: {
    padding: '12px 24px',
    fontSize: '18px',
    cursor: 'pointer',
    position: 'absolute',
    backgroundColor: '#999',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
  },
  image: {
    width: '300px',
    marginTop: '20px',
    borderRadius: '12px',
  },
  messageOverlay: {
  position: "absolute",
  top: "-40px",
  left: "50%",
  transform: "translateX(-50%)",
  backgroundColor: "rgba(255, 77, 109, 0.85)", 
  color: "white",
  padding: "8px 20px",
  borderRadius: "12px",
  fontWeight: "600",
  fontSize: "1.2rem",
  whiteSpace: "nowrap",
  pointerEvents: "none", 
  zIndex: 10,
  boxShadow: "0 0 10px rgba(255, 77, 109, 0.7)",
},

};
