import { useRef, useEffect, useState } from "react";
import "../css/DinoGame.css";

function DinoGame() {
  const canvasRef = useRef(null);
  const cardRef = useRef(null);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const gameState = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const groundY = 110;
    const dinoX = 40;
    const dinoW = 26;
    const dinoH = 30;

    const freshState = () => ({
      dinoY: 0,
      velocity: 0,
      isJumping: false,
      obstacles: [],
      frame: 0,
      speed: 5,
      running: true,
    });

    gameState.current = freshState();
    setScore(0);
    setGameOver(false);

    const jump = () => {
      const g = gameState.current;
      if (!g.running) {
        gameState.current = freshState();
        setScore(0);
        setGameOver(false);
        return;
      }
      if (!g.isJumping) {
        g.isJumping = true;
        g.velocity = -11;
      }
    };

    const handleKey = (e) => {
      if (e.code === "Space") {
        const tag = document.activeElement.tagName;
        if (tag === "INPUT" || tag === "TEXTAREA") return;
        e.preventDefault();
        jump();
      }
    };

    canvas.addEventListener("click", jump);
    window.addEventListener("keydown", handleKey);

    let animationId;

    const drawDino = (yOffset, frame, isJumping) => {
      const baseY = groundY - dinoH + yOffset;
      const legFrame = Math.floor(frame / 6) % 2;

      ctx.fillStyle = "rgba(0,0,0,0.25)";
      ctx.beginPath();
      ctx.ellipse(dinoX + dinoW / 2, groundY + 4, dinoW / 2, 4, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#38bdf8";

      ctx.beginPath();
      ctx.moveTo(dinoX - 2, baseY + 14);
      ctx.lineTo(dinoX - 10, baseY + 10);
      ctx.lineTo(dinoX - 2, baseY + 18);
      ctx.closePath();
      ctx.fill();

      ctx.fillRect(dinoX, baseY + 6, dinoW - 4, 16);

      ctx.fillRect(dinoX + dinoW - 12, baseY - 4, 10, 12);
      ctx.fillRect(dinoX + dinoW - 14, baseY - 4, 14, 8);

      ctx.fillStyle = "#0a0e27";
      ctx.fillRect(dinoX + dinoW - 5, baseY - 2, 2, 2);

      ctx.fillStyle = "#1d6fa8";
      ctx.fillRect(dinoX + dinoW - 16, baseY + 10, 5, 3);

      ctx.fillStyle = "#1d6fa8";
      if (isJumping) {
        ctx.fillRect(dinoX + 4, baseY + 20, 5, 8);
        ctx.fillRect(dinoX + 14, baseY + 20, 5, 8);
      } else if (legFrame === 0) {
        ctx.fillRect(dinoX + 4, baseY + 20, 5, 10);
        ctx.fillRect(dinoX + 14, baseY + 20, 5, 6);
      } else {
        ctx.fillRect(dinoX + 4, baseY + 20, 5, 6);
        ctx.fillRect(dinoX + 14, baseY + 20, 5, 10);
      }
    };

    const drawCactus = (x, h) => {
      ctx.fillStyle = "rgba(0,0,0,0.2)";
      ctx.beginPath();
      ctx.ellipse(x + 5, groundY + 4, 8, 3, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = "#4ade80";
      ctx.fillRect(x, groundY - h, 10, h);
      ctx.fillRect(x - 5, groundY - h + 10, 5, 6);
      ctx.fillRect(x + 10, groundY - h + 16, 5, 6);
    };

    const loop = () => {
      const g = gameState.current;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (g.running) {
        g.frame++;
        g.velocity += 0.55;
        g.dinoY += g.velocity;
        if (g.dinoY > 0) {
          g.dinoY = 0;
          g.velocity = 0;
          g.isJumping = false;
        }

        if (g.frame % 100 === 0) {
          g.obstacles.push({ x: canvas.width, h: 24 + Math.random() * 10 });
        }

        g.obstacles.forEach((ob) => (ob.x -= g.speed));
        g.obstacles = g.obstacles.filter((ob) => ob.x > -20);

        const dinoBox = {
          x: dinoX + 4,
          y: groundY - dinoH + g.dinoY + 4,
          w: dinoW - 8,
          h: dinoH - 8,
        };

        g.obstacles.forEach((ob) => {
          const obBox = { x: ob.x + 2, y: groundY - ob.h, w: 6, h: ob.h };
          const hit =
            dinoBox.x < obBox.x + obBox.w &&
            dinoBox.x + dinoBox.w > obBox.x &&
            dinoBox.y < obBox.y + obBox.h &&
            dinoBox.y + dinoBox.h > obBox.y;

          if (hit) {
            g.running = false;
            setGameOver(true);
            setHighScore((prev) => Math.max(prev, Math.floor(g.frame / 6)));
          }
        });

        if (g.frame % 6 === 0) {
          setScore(Math.floor(g.frame / 6));
        }

        g.speed = 5 + Math.floor(g.frame / 600);
      }

      ctx.strokeStyle = "rgba(255,255,255,0.3)";
      ctx.beginPath();
      ctx.moveTo(0, groundY);
      ctx.lineTo(canvas.width, groundY);
      ctx.stroke();

      drawDino(g.dinoY, g.frame, g.isJumping);
      g.obstacles.forEach((ob) => drawCactus(ob.x, ob.h));

      animationId = requestAnimationFrame(loop);
    };

    loop();

    return () => {
      cancelAnimationFrame(animationId);
      canvas.removeEventListener("click", jump);
      window.removeEventListener("keydown", handleKey);
    };
  }, []);

  const handleCardMove = (e) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    const rotateY = (x / rect.width) * 4;
    const rotateX = -(y / rect.height) * 4;
    card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  };

  const handleCardLeave = () => {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = "perspective(800px) rotateX(0deg) rotateY(0deg)";
  };

  return (
    <div
      ref={cardRef}
      className="dino-card glass-card"
      onMouseMove={handleCardMove}
      onMouseLeave={handleCardLeave}
    >
      <div className="dino-header">
        <p className="dino-title">Weather runner</p>
        <p className="dino-sub">Space or tap to jump · dodge the cactus</p>
      </div>

      <div className="dino-scores">
        <span>Score: {score}</span>
        <span>Best: {highScore}</span>
      </div>

      <canvas
        ref={canvasRef}
        width={600}
        height={130}
        className="dino-canvas"
      />

      {gameOver && (
        <p className="dino-gameover">Game over — click or press space to retry</p>
      )}
    </div>
  );
}

export default DinoGame;