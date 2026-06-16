import Image from "next/image";
import Link from "next/link";
export default function HomePage() {
  return (
<div>
      {/* Hero Section */}
      <section className="bg-primary text-white py-5">
        <div className="container text-center">
          <h1 className="display-4 fw-bold">Welcome to My App</h1>
          <p className="lead">
            Build modern web applications with Next.js and Bootstrap.
          </p>
        </div>
      </section>

      {/* Features */}
      <section className="container py-5">
        <h2 className="text-center mb-4">Our Features</h2>

        <div className="row g-4">
          <div className="col-md-4">
            <div className="card h-100 shadow-sm">
              <div className="card-body text-center">
                <h4>Tab 1</h4>
                <p>
                  Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum 
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card h-100 shadow-sm">
              <div className="card-body text-center">
                <h4>Tab 2</h4>
                <p>
                Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum 
                </p>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card h-100 shadow-sm">
              <div className="card-body text-center">
                <h4>Tab 3</h4>
                <p>
                  Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum 
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
