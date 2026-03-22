const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="border-t border-hr/60 bg-bg-secondary/40 mt-auto">
      <div className="container px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <p className="text-center text-base text-text-secondary">
          © {currentYear} VibeVault. Real-time voice rooms.
        </p>
      </div>
    </footer>
  )
}

export default Footer
