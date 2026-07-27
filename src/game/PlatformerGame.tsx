import { useCallback, useEffect, useRef, useState } from "react";
import "./PlatformerGame.css";
import {
  CANVAS_WIDTH,
  CANVAS_HEIGHT,
  WORLD_WIDTH,
  GRAVITY,
  MOVE_SPEED,
  JUMP_VELOCITY,
  MAX_FALL_SPEED,
  PLAYER_W,
  PLAYER_H,
  START_POS,
  PLATFORMS,
  SPIKES,
  ENEMIES,
  GATES,
  COLLECTIBLES,
  FINISH,
  CATEGORY_COLOR,
  type Rect,
} from "./level";
import { QUESTIONS, type Question } from "../data/questions";

const START_LIVES = 3;
const INVULN_FRAMES = 80;
const LEFT_KEYS = new Set(["ArrowLeft", "a", "A"]);
const RIGHT_KEYS = new Set(["ArrowRight", "d", "D"]);
const JUMP_KEYS = new Set(["ArrowUp", "w", "W", " ", "Spacebar"]);

type Phase = "intro" | "playing" | "won" | "lost";
type Feedback = "idle" | "correct" | "wrong";

interface GateModalState {
  id: string;
  question: Question;
  feedback: Feedback;
}

interface Player {
  x: number;
  y: number;
  vx: number;
  vy: number;
  facing: 1 | -1;
  onGround: boolean;
  invuln: number;
}

interface EnemyState {
  x: number;
  y: number;
  w: number;
  h: number;
  minX: number;
  maxX: number;
  speed: number;
  dir: 1 | -1;
  alive: boolean;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function overlaps(a: Rect, b: Rect): boolean {
  return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
}

function makePlayer(): Player {
  return { x: START_POS[0], y: START_POS[1], vx: 0, vy: 0, facing: 1, onGround: false, invuln: 0 };
}

function makeEnemies(): EnemyState[] {
  return ENEMIES.map((e) => ({ ...e, dir: 1, alive: true }));
}

export default function PlatformerGame() {
  const [phase, setPhase] = useState<Phase>("intro");
  const [lives, setLives] = useState(START_LIVES);
  const [score, setScore] = useState(0);
  const [collectedCount, setCollectedCount] = useState(0);
  const [gateModal, setGateModal] = useState<GateModalState | null>(null);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const playerRef = useRef<Player>(makePlayer());
  const enemiesRef = useRef<EnemyState[]>(makeEnemies());
  const collectedRef = useRef<Set<number>>(new Set());
  const lockedGatesRef = useRef<Set<string>>(new Set(GATES.map((g) => g.id)));
  const respawnRef = useRef<[number, number]>(START_POS);
  const livesRef = useRef(START_LIVES);
  const scoreRef = useRef(0);
  const cameraRef = useRef(0);
  const keysRef = useRef<Set<string>>(new Set());
  const phaseRef = useRef<Phase>("intro");
  const gateModalRef = useRef<GateModalState | null>(null);
  const rafRef = useRef<number>(0);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const queueRef = useRef<Question[]>(shuffle(QUESTIONS));
  const queueIndexRef = useRef(0);

  useEffect(() => {
    phaseRef.current = phase;
  }, [phase]);
  useEffect(() => {
    gateModalRef.current = gateModal;
  }, [gateModal]);

  const nextQuestion = useCallback((): Question => {
    if (queueIndexRef.current >= queueRef.current.length) {
      queueRef.current = shuffle(QUESTIONS);
      queueIndexRef.current = 0;
    }
    const q = queueRef.current[queueIndexRef.current];
    queueIndexRef.current += 1;
    return q;
  }, []);

  const resetGame = useCallback(() => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    queueRef.current = shuffle(QUESTIONS);
    queueIndexRef.current = 0;
    playerRef.current = makePlayer();
    enemiesRef.current = makeEnemies();
    collectedRef.current = new Set();
    lockedGatesRef.current = new Set(GATES.map((g) => g.id));
    respawnRef.current = START_POS;
    livesRef.current = START_LIVES;
    scoreRef.current = 0;
    cameraRef.current = 0;
    keysRef.current = new Set();
    setLives(START_LIVES);
    setScore(0);
    setCollectedCount(0);
    setGateModal(null);
    setPhase("playing");
  }, []);

  const damagePlayer = useCallback(() => {
    const p = playerRef.current;
    if (p.invuln > 0) return;
    livesRef.current -= 1;
    setLives(livesRef.current);
    p.invuln = INVULN_FRAMES;
    p.vx = -p.facing * 6.5;
    p.vy = -7;
    if (livesRef.current <= 0) {
      setPhase("lost");
    }
  }, []);

  const solidRects = useCallback((): Rect[] => {
    const gates = GATES.filter((g) => lockedGatesRef.current.has(g.id));
    return [...PLATFORMS, ...gates];
  }, []);

  // Keyboard input
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (LEFT_KEYS.has(e.key) || RIGHT_KEYS.has(e.key) || JUMP_KEYS.has(e.key)) e.preventDefault();
      keysRef.current.add(e.key);
      if (JUMP_KEYS.has(e.key) && !e.repeat) {
        if (phaseRef.current === "playing" && !gateModalRef.current) {
          const p = playerRef.current;
          if (p.onGround) {
            p.vy = JUMP_VELOCITY;
            p.onGround = false;
          }
        }
      }
    }
    function onKeyUp(e: KeyboardEvent) {
      keysRef.current.delete(e.key);
    }
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  // Game loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const maybeCtx = canvas.getContext("2d");
    if (!maybeCtx) return;
    const ctx: CanvasRenderingContext2D = maybeCtx;

    function triggerGate(id: string) {
      setGateModal({ id, question: nextQuestion(), feedback: "idle" });
    }

    function updatePhysics() {
      const p = playerRef.current;
        const left = [...keysRef.current].some((k) => LEFT_KEYS.has(k));
        const right = [...keysRef.current].some((k) => RIGHT_KEYS.has(k));

        if (left && !right) {
          p.vx = -MOVE_SPEED;
          p.facing = -1;
        } else if (right && !left) {
          p.vx = MOVE_SPEED;
          p.facing = 1;
        } else {
          p.vx = 0;
        }

        p.vy = Math.min(p.vy + GRAVITY, MAX_FALL_SPEED);
        const prevBottom = p.y + PLAYER_H;
        const solids = solidRects();

        // Horizontal movement + collisions
        p.x += p.vx;
        p.x = Math.max(0, Math.min(WORLD_WIDTH - PLAYER_W, p.x));
        const playerRectX: Rect = { x: p.x, y: p.y, w: PLAYER_W, h: PLAYER_H };
        for (const rect of solids) {
          if (!overlaps(playerRectX, rect)) continue;
          if (p.vx > 0) p.x = rect.x - PLAYER_W;
          else if (p.vx < 0) p.x = rect.x + rect.w;
          p.vx = 0;
          playerRectX.x = p.x;

          if (p.invuln <= 0 && "id" in rect && (left || right)) {
            triggerGate((rect as { id: string }).id);
            return;
          }
        }

        // Vertical movement + collisions
        p.y += p.vy;
        p.onGround = false;
        const playerRectY: Rect = { x: p.x, y: p.y, w: PLAYER_W, h: PLAYER_H };
        for (const rect of solids) {
          if (!overlaps(playerRectY, rect)) continue;
          if (p.vy > 0) {
            p.y = rect.y - PLAYER_H;
            p.vy = 0;
            p.onGround = true;
          } else if (p.vy < 0) {
            p.y = rect.y + rect.h;
            p.vy = 0;
          }
          playerRectY.y = p.y;
        }

        // Fell into a pit
        if (p.y > CANVAS_HEIGHT + 80) {
          damagePlayer();
          p.x = respawnRef.current[0];
          p.y = respawnRef.current[1];
          p.vx = 0;
          p.vy = 0;
        }

        const playerRect: Rect = { x: p.x, y: p.y, w: PLAYER_W, h: PLAYER_H };

        // Enemies
        for (const enemy of enemiesRef.current) {
          if (!enemy.alive) continue;
          enemy.x += enemy.speed * enemy.dir;
          if (enemy.x <= enemy.minX) {
            enemy.x = enemy.minX;
            enemy.dir = 1;
          } else if (enemy.x + enemy.w >= enemy.maxX) {
            enemy.x = enemy.maxX - enemy.w;
            enemy.dir = -1;
          }
          if (p.invuln <= 0 && overlaps(playerRect, enemy)) {
            if (p.vy >= 0 && prevBottom <= enemy.y + 10) {
              enemy.alive = false;
              p.vy = -9;
              scoreRef.current += 10;
              setScore(scoreRef.current);
            } else {
              damagePlayer();
            }
          }
        }

        // Spikes
        if (p.invuln <= 0) {
          for (const spike of SPIKES) {
            if (overlaps(playerRect, spike)) {
              damagePlayer();
              break;
            }
          }
        }

        // Collectibles
        COLLECTIBLES.forEach((c, i) => {
          if (collectedRef.current.has(i)) return;
          const rect: Rect = { x: c.x - 12, y: c.y - 12, w: 24, h: 24 };
          if (overlaps(playerRect, rect)) {
            collectedRef.current.add(i);
            scoreRef.current += 5;
            setScore(scoreRef.current);
            setCollectedCount(collectedRef.current.size);
          }
        });

        // Finish
        if (overlaps(playerRect, FINISH)) {
          setPhase("won");
        }

        if (p.invuln > 0) p.invuln -= 1;

      cameraRef.current = Math.max(0, Math.min(WORLD_WIDTH - CANVAS_WIDTH, p.x - CANVAS_WIDTH / 2));
    }

    function step() {
      const paused = phaseRef.current !== "playing" || gateModalRef.current !== null;
      if (!paused) updatePhysics();
      draw(ctx);
      rafRef.current = requestAnimationFrame(step);
    }

    function draw(context: CanvasRenderingContext2D) {
      const camX = cameraRef.current;
      context.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

      const bg = context.createLinearGradient(0, 0, 0, CANVAS_HEIGHT);
      bg.addColorStop(0, "#0f1b33");
      bg.addColorStop(1, "#1c2b4a");
      context.fillStyle = bg;
      context.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

      context.save();
      context.translate(-camX, 0);

      // Platforms
      context.fillStyle = "#3b4b6b";
      for (const plat of PLATFORMS) {
        if (plat.x + plat.w < camX - 20 || plat.x > camX + CANVAS_WIDTH + 20) continue;
        context.fillRect(plat.x, plat.y, plat.w, Math.min(plat.h, CANVAS_HEIGHT - plat.y));
        context.fillStyle = "#5b7bab";
        context.fillRect(plat.x, plat.y, plat.w, 6);
        context.fillStyle = "#3b4b6b";
      }

      // Spikes
      context.fillStyle = "#ef4444";
      for (const spike of SPIKES) {
        const n = Math.round(spike.w / 20);
        for (let i = 0; i < n; i++) {
          const sx = spike.x + i * 20;
          context.beginPath();
          context.moveTo(sx, spike.y + spike.h);
          context.lineTo(sx + 10, spike.y);
          context.lineTo(sx + 20, spike.y + spike.h);
          context.closePath();
          context.fill();
        }
      }

      // Gates
      for (const gate of GATES) {
        if (!lockedGatesRef.current.has(gate.id)) continue;
        context.fillStyle = "rgba(248, 113, 113, 0.25)";
        context.fillRect(gate.x, gate.y, gate.w, gate.h);
        context.strokeStyle = "#f87171";
        context.lineWidth = 3;
        context.setLineDash([6, 6]);
        context.strokeRect(gate.x, gate.y, gate.w, gate.h);
        context.setLineDash([]);
        context.fillStyle = "#fecaca";
        context.font = "bold 20px system-ui";
        context.textAlign = "center";
        context.fillText("?", gate.x + gate.w / 2, gate.y + gate.h / 2 + 7);
      }

      // Collectibles
      COLLECTIBLES.forEach((c, i) => {
        if (collectedRef.current.has(i)) return;
        context.fillStyle = CATEGORY_COLOR[c.category];
        context.beginPath();
        context.arc(c.x, c.y, 12, 0, Math.PI * 2);
        context.fill();
        context.fillStyle = "#0f1b33";
        context.font = "bold 13px system-ui";
        context.textAlign = "center";
        context.fillText(c.code, c.x, c.y + 4);
      });

      // Enemies
      for (const enemy of enemiesRef.current) {
        if (!enemy.alive) continue;
        context.fillStyle = "#a855f7";
        context.beginPath();
        const cx = enemy.x + enemy.w / 2;
        const cy = enemy.y + enemy.h / 2;
        context.moveTo(cx + enemy.w / 2, cy);
        for (let a = 0; a <= Math.PI * 2; a += Math.PI / 6) {
          const wobble = 1 + 0.12 * Math.sin(a * 3 + performance.now() / 150);
          context.lineTo(cx + Math.cos(a) * (enemy.w / 2) * wobble, cy + Math.sin(a) * (enemy.h / 2) * wobble);
        }
        context.closePath();
        context.fill();
        context.fillStyle = "#1c0a2e";
        context.beginPath();
        context.arc(cx - 6, cy - 2, 2.5, 0, Math.PI * 2);
        context.arc(cx + 6, cy - 2, 2.5, 0, Math.PI * 2);
        context.fill();
      }

      // Finish flag
      context.fillStyle = "#94a3b8";
      context.fillRect(FINISH.x + FINISH.w / 2 - 2, FINISH.y, 4, FINISH.h);
      context.fillStyle = "#facc15";
      context.beginPath();
      context.moveTo(FINISH.x + FINISH.w / 2 + 2, FINISH.y);
      context.lineTo(FINISH.x + FINISH.w / 2 + 34, FINISH.y + 12);
      context.lineTo(FINISH.x + FINISH.w / 2 + 2, FINISH.y + 24);
      context.closePath();
      context.fill();
      context.fillStyle = "#e2e8f0";
      context.font = "12px system-ui";
      context.textAlign = "center";
      context.fillText("Native Fold", FINISH.x + FINISH.w / 2, FINISH.y - 8);

      // Player (drawn as a short folded "peptide chain")
      const p = playerRef.current;
      const flashHidden = p.invuln > 0 && Math.floor(p.invuln / 6) % 2 === 0;
      if (!flashHidden) {
        const cx = p.x + PLAYER_W / 2;
        const cy = p.y + PLAYER_H / 2;
        context.strokeStyle = "#38bdf8";
        context.lineWidth = 4;
        context.beginPath();
        context.moveTo(cx - 10 * p.facing, cy + 6);
        context.lineTo(cx, cy);
        context.lineTo(cx + 8 * p.facing, cy - 8);
        context.stroke();
        context.fillStyle = "#0ea5e9";
        context.beginPath();
        context.arc(cx - 10 * p.facing, cy + 6, 4, 0, Math.PI * 2);
        context.fill();
        context.fillStyle = "#38bdf8";
        context.beginPath();
        context.arc(cx + 8 * p.facing, cy - 8, 6.5, 0, Math.PI * 2);
        context.fill();
        context.fillStyle = "#082f49";
        context.beginPath();
        context.arc(cx + 8 * p.facing + 2 * p.facing, cy - 9, 1.6, 0, Math.PI * 2);
        context.fill();
      }

      context.restore();
    }

    rafRef.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafRef.current);
  }, [phase, damagePlayer, nextQuestion, solidRects]);

  function answerGate(choiceIndex: number) {
    if (!gateModal || gateModal.feedback !== "idle") return;
    const correct = choiceIndex === gateModal.question.correctIndex;

    if (correct) {
      setGateModal({ ...gateModal, feedback: "correct" });
      scoreRef.current += 15;
      setScore(scoreRef.current);
      const gateSpec = GATES.find((g) => g.id === gateModal.id);
      if (gateSpec) respawnRef.current = [gateSpec.x + 30, 380];
      timeoutRef.current = setTimeout(() => {
        lockedGatesRef.current.delete(gateModal.id);
        setGateModal(null);
      }, 1100);
    } else {
      setGateModal({ ...gateModal, feedback: "wrong" });
      timeoutRef.current = setTimeout(() => {
        damagePlayer();
        setGateModal(null);
      }, 1400);
    }
  }

  const totalCollectibles = COLLECTIBLES.length;

  function handleTouch(dir: "left" | "right" | "none") {
    keysRef.current.delete("ArrowLeft");
    keysRef.current.delete("ArrowRight");
    if (dir === "left") keysRef.current.add("ArrowLeft");
    if (dir === "right") keysRef.current.add("ArrowRight");
  }

  function handleTouchJump() {
    if (phaseRef.current === "playing" && !gateModalRef.current) {
      const p = playerRef.current;
      if (p.onGround) {
        p.vy = JUMP_VELOCITY;
        p.onGround = false;
      }
    }
  }

  if (phase === "intro") {
    return (
      <div className="plat-shell">
        <div className="intro-card">
          <h2>🧬 Fold &amp; Run</h2>
          <p>
            You're a nascent polypeptide chain running through the cell toward{" "}
            <strong>native fold</strong>. Jump platforms, stomp misfolded aggregates from above,
            and avoid denaturing hazards. Locked gates block your path — answer the question
            correctly to pass. Collect amino acids (color-coded by side-chain class) along the
            way.
          </p>
          <ul className="intro-rules">
            <li>Move: arrow keys / A-D. Jump: up / W / space</li>
            <li>{START_LIVES} lives — hazards, enemies, and wrong answers cost one</li>
            <li>Reach the finish flag to achieve native fold</li>
          </ul>
          <button className="primary-btn" onClick={resetGame}>
            Start running
          </button>
        </div>
      </div>
    );
  }

  if (phase === "won") {
    return (
      <div className="plat-shell">
        <div className="intro-card">
          <h2>🔋 Native fold achieved!</h2>
          <p>
            You reached the finish with <strong>{score}</strong> points and {lives}{" "}
            {lives === 1 ? "life" : "lives"} remaining.
          </p>
          <button className="primary-btn" onClick={resetGame}>
            Run it again
          </button>
        </div>
      </div>
    );
  }

  if (phase === "lost") {
    return (
      <div className="plat-shell">
        <div className="intro-card">
          <h2>📉 Denatured!</h2>
          <p>
            You ran out of lives with a score of <strong>{score}</strong>. Try again!
          </p>
          <button className="primary-btn" onClick={resetGame}>
            Try again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="plat-shell">
      <div className="hud">
        <div className="hud-stat">
          {Array.from({ length: START_LIVES }).map((_, i) => (
            <span key={i} className={i < lives ? "life on" : "life off"}>
              🔋
            </span>
          ))}
        </div>
        <div className="hud-stat">⚡ {score}</div>
        <div className="hud-stat">
          {collectedCount}/{totalCollectibles} amino acids
        </div>
      </div>

      <div className="canvas-wrap">
        <canvas ref={canvasRef} width={CANVAS_WIDTH} height={CANVAS_HEIGHT} />
      </div>

      <div className="touch-controls">
        <div className="touch-move">
          <button
            onPointerDown={() => handleTouch("left")}
            onPointerUp={() => handleTouch("none")}
            onPointerLeave={() => handleTouch("none")}
            aria-label="Move left"
          >
            ◀
          </button>
          <button
            onPointerDown={() => handleTouch("right")}
            onPointerUp={() => handleTouch("none")}
            onPointerLeave={() => handleTouch("none")}
            aria-label="Move right"
          >
            ▶
          </button>
        </div>
        <button className="touch-jump" onPointerDown={handleTouchJump} aria-label="Jump">
          ▲ Jump
        </button>
      </div>

      {gateModal && (
        <div className="modal-overlay">
          <div className={`modal-card ${gateModal.feedback}`}>
            <div className="modal-badge">🔒 Locked gate</div>
            <p className="modal-question">{gateModal.question.prompt}</p>
            <div className="modal-choices">
              {gateModal.question.choices.map((choice, i) => {
                const isCorrectChoice = i === gateModal.question.correctIndex;
                let choiceClass = "choice";
                if (gateModal.feedback !== "idle") {
                  if (isCorrectChoice) choiceClass += " reveal-correct";
                  else if (gateModal.feedback === "wrong") choiceClass += " reveal-wrong";
                }
                return (
                  <button
                    key={i}
                    className={choiceClass}
                    disabled={gateModal.feedback !== "idle"}
                    onClick={() => answerGate(i)}
                  >
                    {choice}
                  </button>
                );
              })}
            </div>
            {gateModal.feedback !== "idle" && (
              <p className={`modal-feedback ${gateModal.feedback}`}>
                {gateModal.feedback === "correct" ? "✅ Correct — gate open!" : "❌ Not quite."}{" "}
                {gateModal.question.explanation}
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
