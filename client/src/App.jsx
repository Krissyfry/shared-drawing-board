import { useEffect, useState } from "react";
import { socket } from "./socket";
import Toolbar from "./Toolbar";
import Canvas from "./Canvas";

export default function App() {
  const [color, setColor] = useState("#000000");
  const [size, setSize] = useState(4);
  const [tool, setTool] = useState("pen");
  const [emoji, setEmoji] = useState("⭐");
  const [userCount, setUserCount] = useState(0);

  useEffect(() => {
    const handleUsers = (count) => setUserCount(count);

    socket.on("users", handleUsers);
    socket.emit("getUsers");

    return () => socket.off("users", handleUsers);
  }, []);

  const handleClear = () => socket.emit("clear");

  return (
    <main className="app-shell">
      <header className="app-header">
        <h1>Shared Drawing Board</h1>
        <span className="online-pill">🟢 {userCount} online</span>
      </header>

      <Toolbar
        color={color}
        setColor={setColor}
        size={size}
        setSize={setSize}
        tool={tool}
        setTool={setTool}
        emoji={emoji}
        setEmoji={setEmoji}
        onClear={handleClear}
      />

      <Canvas color={color} size={size} tool={tool} emoji={emoji} />
    </main>
  );
}
