function renderCellValue(value) {
  if (value === "X") {
    return <span className="text-cyan-300 drop-shadow-[0_0_18px_rgba(34,211,238,0.35)]">X</span>
  }

  if (value === "O") {
    return <span className="text-emerald-300 drop-shadow-[0_0_18px_rgba(52,211,153,0.35)]">O</span>
  }

  return <span className="text-white/15">·</span>
}

export default function GameBoard({
  board,
  onCellClick,
  disabled = false,
  winning = false,
}) {
  const cells = board.split("")

  return (
    <div className="grid grid-cols-3 gap-3 md:gap-4">
      {cells.map((cell, index) => (
        <button
          key={index}
          onClick={() => onCellClick(index)}
          disabled={disabled || cell !== "-"}
          className={`aspect-square rounded-[28px] border text-6xl font-black transition md:text-8xl xl:text-[5.5rem] ${
            winning
              ? "border-emerald-400/30 bg-emerald-400/10"
              : "border-white/10 bg-white/[0.07] hover:border-cyan-400/30 hover:bg-cyan-400/10"
          } disabled:cursor-not-allowed disabled:opacity-100`}
        >
          {renderCellValue(cell)}
        </button>
      ))}
    </div>
  )
}