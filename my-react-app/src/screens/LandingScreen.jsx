function LandingScreen() {
  return (
    <section id="home" className="hero-section d-flex align-items-center">
      <div className="container-fluid px-4 px-lg-5 py-4 py-lg-5">
        <div className="row align-items-center g-4 g-lg-5">
          <div className="col-lg-6 text-center">
            <h1 className="hero-title">THAI ROYALE SPA</h1>
            <p className="hero-tagline">THE ART OF RELAXATION PERFECTED</p>
            <p className="hero-subtitle mx-auto">
              Experience Thai Royale Spa where you'll be treated like ROYALTY.
            </p>
          </div>

          <div className="col-lg-6">
            <img
              src="/banner_thai.png"
              alt="Thai Royale Spa interior reception"
              className="img-fluid w-100 banner-image"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default LandingScreen
