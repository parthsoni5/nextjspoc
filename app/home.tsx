import Link from "next/link";

export default function Home() {
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-primary text-white py-5">
        <div className="container text-center">
          <h1 className="display-4 fw-bold">Welcome to My App</h1>
          <p className="lead">
            Build modern web applications with Next.js and Bootstrap.
          </p>

          <Link href="/about" className="btn btn-light btn-lg mt-3">
            Learn More
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="container py-5">
        <h2 className="text-center mb-4">Our Features</h2>

        <div className="row g-4">
          <div className="col-md-4">
            <div className="card h-100 shadow-sm">
              <div className="card-body text-center">
                <h4>Fast</h4>
                <p>
                  Powered by Next.js for exceptional performance and SEO.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card h-100 shadow-sm">
              <div className="card-body text-center">
                <h4>Responsive</h4>
                <p>
                  Works seamlessly across desktop, tablet, and mobile devices.
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card h-100 shadow-sm">
              <div className="card-body text-center">
                <h4>Modern</h4>
                <p>
                  Built with the latest technologies and best practices.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}