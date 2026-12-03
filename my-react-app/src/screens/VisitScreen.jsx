function VisitScreen() {
  return (
    <section id="visit" className="about-section d-flex align-items-center py-5">
      <div className="container-fluid px-4 px-lg-5 py-3 py-lg-4">
        <div className="row align-items-center g-4 g-lg-5">
          <div className="col-lg-6">
            <img
              src="/team.png"
              alt="Thai Royale Spa Angeles City Branch Team"
              className="img-fluid w-100 team-image"
            />
          </div>

          <div className="col-lg-6 px-lg-4">
            <h2 className="about-title text-center mb-4">
              THE ART OF RELAXATION,
              <span className="d-block about-title-accent">PERFECTED</span>
            </h2>
            <p className="about-copy mb-4">
              From the moment you walk through our doors on MacArthur Highway,
              the city fades. Bright, immaculate, and serene &mdash; our Angeles
              City reception welcomes you into a space designed for pure calm.
            </p>
            <p className="about-copy mb-4">
              Foot &amp; body massage, aroma rituals, and signature packages
              await. Book your experience today.
            </p>

            <div className="d-flex flex-column align-items-start gap-3">
              <div className="d-flex flex-wrap align-items-center gap-3">
                <a href="tel:09190908772" className="visit-phone">
                  Call: 0919 090 8772
                </a>
                <a
                  href="https://www.google.com/maps/search/?api=1&query=Thai+Royale+Spa+MacArthur+Highway+Angeles+City"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn maps-button"
                >
                  Google Maps
                </a>
              </div>
              <div className="packages-box visit-social-row d-flex flex-wrap align-items-center gap-2 p-3">
                <a
                  href="mailto:thairoyalespaangeles@gmail.com"
                  className="visit-social-link"
                >
                  thairoyalespaangeles@gmail.com
                </a>
                <a
                  href="https://www.facebook.com/search/top?q=Thai%20Royale%20Spa%20Angeles"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="visit-social-link"
                >
                  Facebook
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default VisitScreen
