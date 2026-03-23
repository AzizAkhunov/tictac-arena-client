export default function GradientButton({
  children,
  className = "",
  type = "button",
  ...props
}) {
  return (
    <button
      type={type}
      className={`rounded-2xl px-5 py-3 font-semibold text-white transition duration-200 hover:scale-[1.02] active:scale-[0.98] bg-gradient-to-r from-indigo-500 via-cyan-500 to-emerald-500 shadow-lg shadow-cyan-900/30 disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}