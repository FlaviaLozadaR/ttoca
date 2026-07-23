function LoadingScreen() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-cream">
      <div className="text-center">
        <div className="mx-auto mb-4 h-16 w-16 animate-spin rounded-full border-4 border-gold-500 border-t-transparent" />
        <p className="font-semibold text-gray-600">Cargando portafolio...</p>
      </div>
    </div>
  )
}

export default LoadingScreen
