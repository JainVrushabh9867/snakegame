import React, { useState, useEffect } from "react";
import "./App.css";

const boardSize = 10;

const getRandomPosition = (snake) => {
  let position;
  do {
    position = [
      Math.floor(Math.random() * boardSize),
      Math.floor(Math.random() * boardSize),
    ];
  } while (snake.some(([x, y]) => x === position[0] && y === position[1]));
  return position;
};

function App() {
  const [snake, setSnake] = useState([[0, 0]]);
  const [food, setFood] = useState(getRandomPosition([[0, 0]]));
  const [direction, setDirection] = useState([0, 1]); // right
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (gameOver) return;
      if (e.key === "ArrowUp" && direction[0] !== 1) setDirection([-1, 0]);
      else if (e.key === "ArrowDown" && direction[0] !== -1) setDirection([1, 0]);
      else if (e.key === "ArrowLeft" && direction[1] !== 1) setDirection([0, -1]);
      else if (e.key === "ArrowRight" && direction[1] !== -1) setDirection([0, 1]);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [direction, gameOver]);

  // Game loop
  useEffect(() => {
    if (gameOver) return;
    const interval = setInterval(() => {
      setSnake((prev) => {
        const newHead = [
          prev[0][0] + direction[0],
          prev[0][1] + direction[1],
        ];

        // Game Over conditions
        if (
          newHead[0] < 0 ||
          newHead[1] < 0 ||
          newHead[0] >= boardSize ||
          newHead[1] >= boardSize ||
          prev.some(([x, y]) => x === newHead[0] && y === newHead[1])
        ) {
          setGameOver(true);
          return prev;
        }

        let newSnake = [newHead, ...prev];

        // If eats food
        if (newHead[0] === food[0] && newHead[1] === food[1]) {
          setFood(getRandomPosition(newSnake));
          setScore((s) => s + 1);
        } else {
          newSnake.pop(); // remove tail
        }

        return newSnake;
      });
    }, 200);

    return () => clearInterval(interval);
  }, [direction, food, score, gameOver]);

  const handleRestart = () => {
    setSnake([[0, 0]]);
    setFood(getRandomPosition([[0, 0]]));
    setDirection([0, 1]);
    setScore(0);
    setGameOver(false);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #f8ffae 0%, #43cea2 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "Segoe UI, Arial, sans-serif",
      }}
    >
      <div
        style={{
          background: "#fff",
          borderRadius: 18,
          boxShadow: "0 8px 32px rgba(67,233,123,0.12)",
          padding: "32px 36px 24px 36px",
          marginBottom: 24,
          minWidth: 340,
          maxWidth: 400,
        }}
      >
        <h2
          style={{
            margin: 0,
            marginBottom: 16,
            fontWeight: 700,
            letterSpacing: 1,
            color: "#38f9d7",
            textShadow: "0 2px 8px #43e97b33",
          }}
        >
          🐍 Snake Game
        </h2>
        <div
          style={{
            marginBottom: 18,
            fontSize: 22,
            fontWeight: 600,
            color: "#222",
            background: "linear-gradient(90deg, #43e97b 0%, #38f9d7 100%)",
            borderRadius: 8,
            padding: "6px 0",
            boxShadow: "0 2px 8px #38f9d733",
            letterSpacing: 1,
          }}
        >
          Score: <span style={{ color: "#fff", textShadow: "0 1px 4px #43e97b" }}>{score}</span>
        </div>
        <button
          onClick={handleRestart}
          style={{
            marginBottom: 18,
            padding: "8px 28px",
            fontSize: 16,
            fontWeight: 600,
            background: "linear-gradient(90deg, #43e97b 0%, #38f9d7 100%)",
            color: "#fff",
            border: "none",
            borderRadius: 8,
            boxShadow: "0 2px 8px #38f9d733",
            cursor: "pointer",
            transition: "background 0.2s, box-shadow 0.2s",
          }}
        >
          Restart
        </button>
        {gameOver && (
          <div
            style={{
              color: "#ff5f6d",
              fontWeight: "bold",
              marginBottom: 12,
              fontSize: 20,
              letterSpacing: 1,
              textShadow: "0 2px 8px #ff5f6d33",
            }}
          >
            Game Over!
          </div>
        )}
        <div className="game-board" style={{ margin: "0 auto" }}>
          {[...Array(boardSize)].map((_, row) => (
            <div key={row} className="row">
              {[...Array(boardSize)].map((_, col) => {
                const isHead = snake[0][0] === row && snake[0][1] === col;
                const isBody = snake.slice(1).some(([x, y]) => x === row && y === col);
                const isFood = food[0] === row && food[1] === col;
                return (
                  <div
                    key={col}
                    className={`cell ${isHead ? "snake-head" : isBody ? "snake" : ""} ${
                      isFood ? "food" : ""
                    }`}
                  />
                );
              })}
            </div>
          ))}
        </div>
      </div>
      <div style={{ color: "#333", opacity: 0.7, fontSize: 15, marginTop: 8 }}>
        Use <b>Arrow Keys</b> to play!
      </div>
    </div>
  );
}

export default App;