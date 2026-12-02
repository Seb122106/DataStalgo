function LandingScreen() {
  return (
    <section id="home" className="trs-hero d-flex align-items-center">
      <div className="container-fluid px-4 px-lg-5 py-4 py-lg-5">
        <div className="row align-items-center g-4 g-lg-5">
          <div className="col-lg-6 text-center">
            <h1 className="trs-hero-title">THAI ROYALE SPA</h1>
            <p className="trs-hero-tagline">THE ART OF RELAXATION PERFECTED</p>
            <p className="trs-hero-subtitle mx-auto">
              AN AUTHENTIC THAI SANCTUARY ON MACARTHUR HIGHWAY.
            </p>
          </div>

          <div className="col-lg-6">
            <img
              src="/banner_thai.png"
              alt="Thai Royale Spa interior reception"
              className="img-fluid w-100 trs-banner-img"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default LandingScreen
