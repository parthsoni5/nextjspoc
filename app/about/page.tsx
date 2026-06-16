export default function About() {
  return (
    <div>
      {/* Header */}
      <section className="bg-dark text-white py-5">
        <div className="container text-center">
          <h1 className="display-5 fw-bold">About Us</h1>
          <p className="lead">
            Learn more about our mission and what we do.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="container py-5">
        <div className="row align-items-center">
          <div className="col-md-6">
            <h2>Who We Are</h2>
            <p>
              We are passionate developers building scalable and modern web
              applications using Next.js and Bootstrap.
            </p>

            <p>
              Our goal is to create fast, responsive, and user-friendly
              experiences for everyone.
            </p>
          </div>

          <div className="col-md-6">
            <div className="card shadow">
              <div className="card-body">
                <h4>Our Mission</h4>
                <p>
                  Deliver high-quality software solutions that help businesses
                  grow and succeed.
                </p>

                <hr />

                <h4>Our Vision</h4>
                <p>
                  Become a trusted technology partner through innovation and
                  reliability.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}