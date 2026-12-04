export default function AuthLayout({ children }) {
  return (
    <div className="relative min-h-screen flex items-center justify-center p-4 sm:p-6 overflow-hidden">
      {/* Background Image from destination cards */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/auth-bg.jpg')" }}
      />
      <div className="absolute inset-0 bg-black/10 backdrop-blur-[1px]" />

      {/* Auth Card container */}
      <div className="relative z-10 w-full max-w-md">
        {children}
      </div>
    </div>
  )
}
