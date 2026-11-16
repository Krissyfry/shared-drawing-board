export default function Toolbar({
  color,
  setColor,
  size,
  setSize,
  tool,
  setTool,
  emoji,
  setEmoji,
  onClear,
}) {
  return (
    <div className="toolbar">
      <label>
        Tool
        <select value={tool} onChange={(e) => setTool(e.target.value)}>
          <option value="pen">Pen</option>
          <option value="eraser">Eraser</option>
          <option value="stamp">Stamp</option>
        </select>
      </label>

      {tool === "stamp" ? (
        <label>
          Emoji
          <select value={emoji} onChange={(e) => setEmoji(e.target.value)}>
            <option value="⭐">⭐</option>
            <option value="🔥">🔥</option>
            <option value="🌈">🌈</option>
            <option value="🎉">🎉</option>
            <option value="💡">💡</option>
            <option value="❤️">❤️</option>
            <option value="🌼">🌼</option>
          </select>
        </label>
      ) : (
        <>
          {tool === "pen" && (
            <label>
              Color
              <input
                type="color"
                value={color}
                onChange={(e) => setColor(e.target.value)}
              />
            </label>
          )}

          <label>
            Size
            <input
              type="range"
              min="1"
              max="30"
              value={size}
              onChange={(e) => setSize(Number(e.target.value))}
            />
            {size}px
          </label>
        </>
      )}

      <button onClick={onClear}>Clear</button>
    </div>
  );
}
