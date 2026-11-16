import { useEffect, useRef } from "react";
import { socket } from "./socket";

function drawLine(ctx, { x1, y1, x2, y2, color, size, tool }) {
  ctx.globalCompositeOperation =
    tool === "eraser" ? "destination-out" : "source-over";
  ctx.strokeStyle = color;
  ctx.lineWidth = size;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
  ctx.globalCompositeOperation = "source-over";
}

function drawStamp(ctx, { x, y, emoji, size }) {
  ctx.font = `${size * 4}px sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText(emoji, x, y);
}

export default function Canvas({ color, size, tool, emoji }) {
  const canvasRef = useRef(null);
  const isDrawing = useRef(false);
  const lastPos = useRef(null);

  const getCtx = () => canvasRef.current?.getContext("2d");

  useEffect(() => {
    const handleDraw = (line) => {
      const ctx = getCtx();
      if (ctx) drawLine(ctx, line);
    };

    const handleStamp = (stamp) => {
      const ctx = getCtx();
      if (ctx) drawStamp(ctx, stamp);
    };

    const handleClear = () => {
      const canvas = canvasRef.current;
      const ctx = getCtx();
      if (canvas && ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    };

    socket.on("draw", handleDraw);
    socket.on("stamp", handleStamp);
    socket.on("clear", handleClear);

    return () => {
      socket.off("draw", handleDraw);
      socket.off("stamp", handleStamp);
      socket.off("clear", handleClear);
    };
  }, []);

  const handleMouseDown = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    if (tool === "stamp") {
      const stamp = { x, y, emoji, size: size * 2 };
      drawStamp(getCtx(), stamp);
      socket.emit("stamp", stamp);
      return;
    }

    isDrawing.current = true;
    lastPos.current = { x, y };
  };

  const handleMouseMove = (e) => {
    if (!isDrawing.current || tool === "stamp") return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const line = {
      x1: lastPos.current.x,
      y1: lastPos.current.y,
      x2: x,
      y2: y,
      color,
      size,
      tool,
    };

    drawLine(getCtx(), line);
    socket.emit("draw", line);
    lastPos.current = { x, y };
  };

  const stopDrawing = () => {
    isDrawing.current = false;
  };

  return (
    <canvas
      ref={canvasRef}
      width={600}
      height={400}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={stopDrawing}
      onMouseLeave={stopDrawing}
    />
  );
}
