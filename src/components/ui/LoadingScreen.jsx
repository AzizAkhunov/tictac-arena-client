export default function LoadingScreen({ text = "Loading..." }) {
  return (
    <div className="flex min-h-screen items-center justify-center px-6">
      <div className="glass rounded-3xl px-8 py-6 text-center shadow-2xl">
        <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-white/20 border-t-cyan-400" />
        <p className="mt-4 text-slate-200">{text}</p>
      </div>
    </div>
  )
}