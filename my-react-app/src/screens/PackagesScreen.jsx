function PackagesScreen() {
  return (
    <section id="packages" className="packages-section py-5">
      <div className="container-fluid px-4 px-lg-5 py-3 py-lg-4">
        <div className="row align-items-stretch g-4 g-lg-5">
          <div className="col-lg-5 d-flex">
            <div className="packages-box d-flex flex-column justify-content-between w-100 p-4 p-lg-5">
              <h2 className="section-title text-center text-lg-start mb-4">
                SULIT <span className="section-title-accent">PACKAGES</span>
              </h2>

              <div className="d-flex flex-column gap-3 flex-grow-1 justify-content-center">
                <div className="package-row d-flex align-items-center justify-content-between gap-3">
                  <h3 className="package-name mb-0">PACKAGE 1</h3>
                  <p className="package-description mb-0">
                    1 hr Swedish Body Massage + 30 min Foot or Back Massage &mdash; &#8369;750
                  </p>
                </div>

                <div className="package-row d-flex align-items-center justify-content-between gap-3">
                  <h3 className="package-name mb-0">PACKAGE 2</h3>
                  <p className="package-description mb-0">
                    1 hr Swedish Body Massage + 1 hr Foot Massage &mdash; &#8369;998
                  </p>
                </div>

                <div className="package-row d-flex align-items-center justify-content-between gap-3">
                  <h3 className="package-name mb-0">PACKAGE 3</h3>
                  <p className="package-description mb-0">
                    1 hr Swedish Body Massage + 1 hr Back Massage &mdash; &#8369;998
                  </p>
                </div>

                <div className="package-row d-flex align-items-center justify-content-between gap-3">
                  <h3 className="package-name mb-0">PACKAGE 4</h3>
                  <p className="package-description mb-0">
                    1 hr Back Massage + 1 hr Foot Massage &mdash; &#8369;998
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-7 d-flex flex-column justify-content-center gap-4">
            <div className="d-flex flex-column flex-md-row align-items-md-center gap-4">
              <img
                src="/suite_couples.png"
                alt="Thai Royale Spa Couples Suite"
                className="img-fluid suite-image"
              />
              <div>
                <h3 className="suite-title mb-2">COUPLES SUITE</h3>
                <p className="massage-description mb-0">
                  Private two-bed suite designed for couples or friends to unwind
                  together in quiet comfort.
                </p>
              </div>
            </div>

            <div className="d-flex flex-column flex-md-row-reverse align-items-md-center gap-4">
              <img
                src="/suite_single.png"
                alt="Thai Royale Spa Private Room"
                className="img-fluid suite-image"
              />
              <div>
                <h3 className="suite-title mb-2">PRIVATE ROOM</h3>
                <p className="massage-description mb-0">
                  A serene single-bed sanctuary for uninterrupted solo
                  relaxation and restorative bodywork.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default PackagesScreen
