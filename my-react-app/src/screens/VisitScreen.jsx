function VisitScreen() {
  return (
    <section id="visit" className="trs-about-section d-flex align-items-center py-5">
      <div className="container-fluid px-4 px-lg-5 py-3 py-lg-4">
        <div className="row align-items-center g-4 g-lg-5">
          <div className="col-lg-6">
            <img
              src="/team.png"
              alt="Thai Royale Spa Angeles City Branch Team"
              className="img-fluid w-100 trs-team-img"
            />
          </div>

          <div className="col-lg-6 px-lg-4">
            <h2 className="trs-about-title text-center mb-4">
              THE ART OF RELAXATION,
              <span className="d-block trs-about-title-accent">PERFECTED</span>
            </h2>
            <p className="trs-about-copy mb-4">
              From the moment you walk through our doors on MacArthur Highway,
              the city fades. Bright, immaculate, and serene &mdash; our Angeles
              City reception welcomes you into a space designed for pure calm.
            </p>
            <p className="trs-about-copy mb-0">
              Foot &amp; body massage, aroma rituals, and signature packages
              await. Book your experience today.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default VisitScreen
