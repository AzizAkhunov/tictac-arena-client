import Navbar from "./Navbar"

export default function AppShell({ children }) {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-8 md:px-6 md:py-10">
        {children}
      </main>
    </div>
  )
}