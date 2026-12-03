function Catalogue() {
  return (
    <section id="catalogue" className="favorites-section py-5">
      <div className="container py-3 py-lg-4">
        <h2 className="section-title text-center mb-5">
          ALL TIME <span className="section-title-accent">FAVORITES</span>
        </h2>

        <div className="favorite-box d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3 gap-md-5 mb-4">
          <h3 className="massage-name favorite-half text-center text-md-start mb-0">
            SWEDISH BODY MASSAGE
          </h3>
          <p className="massage-description favorite-half text-center text-md-start mb-0">
            Long, gentle strokes with warm oil to ease tension, improve
            circulation, and calm the body.
          </p>
        </div>

        <div className="favorite-box d-flex flex-column flex-md-row-reverse align-items-md-center justify-content-between gap-3 gap-md-5 mb-4">
          <h3 className="massage-name favorite-half text-center text-md-end mb-0">
            THAI BODY MASSAGE
          </h3>
          <p className="massage-description favorite-half text-center text-md-start mb-0">
            Traditional dry massage using rhythmic acupressure and assisted
            stretching to relieve stiffness.
          </p>
        </div>

        <div className="favorite-box d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3 gap-md-5 mb-4">
          <h3 className="massage-name favorite-half text-center text-md-start mb-0">
            ROYALE BACK MASSAGE W/ OIL
          </h3>
          <p className="massage-description favorite-half text-center text-md-start mb-0">
            Focused back, neck, and shoulder therapy with soothing oil to
            release deep muscle knots.
          </p>
        </div>

        <div className="favorite-box d-flex flex-column flex-md-row-reverse align-items-md-center justify-content-between gap-3 gap-md-5 mb-5">
          <h3 className="massage-name favorite-half text-center text-md-end mb-0">
            RELAXING FOOT MASSAGE W/ HOT PADS
          </h3>
          <p className="massage-description favorite-half text-center text-md-start mb-0">
            Targeted foot pressure-point work paired with warm herbal hot pads
            to soothe tired legs.
          </p>
        </div>

        <div className="rates-box mx-auto p-4 text-center">
          <h3 className="rates-heading mb-3">RATES</h3>
          <div className="d-flex flex-wrap justify-content-center gap-3 gap-md-5 mb-2">
            <span>1 Hour &mdash; &#8369;500</span>
            <span>1.5 Hours &mdash; &#8369;750</span>
            <span>2 Hours &mdash; &#8369;998</span>
          </div>
          <p className="rates-addons mb-0">
            Add-ons: Aromatherapy Oil +&#8369;50 &bull; Ventosa +&#8369;150 &bull; Hot Stone +&#8369;200
          </p>
        </div>
      </div>
    </section>
  )
}

export default Catalogue
