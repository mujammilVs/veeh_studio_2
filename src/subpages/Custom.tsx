import React from "react";
import bgService from "../assets/slider-1.webp";
// import serviceImg from "../assets/slider-1.webp";
// import aboutImg from "../assets/slider-1.webp";
// import bgBlack from "../assets/slider-1.webp";

const CustomDesign = () => {
  return (
    <div className="bg-white pt-20">
      {/* Page Title Section */}
      <section
        className="relative py-28 flex flex-col items-center justify-center text-center bg-gray-900 text-white"
        style={{
          backgroundImage: `url(${bgService})`,
          backgroundPosition: "center",
          backgroundRepeat: "repeat-y",
          backgroundSize: "cover",
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative z-10">
          <h1 className="text-4xl font-semibold tracking-wide">
            Custom Design
          </h1>
          <p className="mt-4 text-lg text-gray-200">
            We're an architecture firm helping growing organizations.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section
        className="relative py-20 bg-gray-200"
        style={{
          //   backgroundImage: `url(${bgService})`,
          backgroundPosition: "center",
          backgroundRepeat: "repeat-y",
          backgroundSize: "cover",
        }}
      >
        <div className="container mx-auto grid lg:grid-cols-3 gap-12 px-6">
          {/* Left Content */}
          <div className="lg:col-span-2 space-y-10">
            <div>
              <span className="text-gray-400 text-lg tracking-wide">
                Architecture is about experience
              </span>
              <h2 className="text-4xl font-medium text-gray-900 mt-3 tracking-widest">
                We focused on technically complex projects
              </h2>
              <p className="text-gray-600 mt-6 text-lg leading-relaxed">
                Arki Architecture is a New-York-based studio practice focused on
                modern design, interiors and landscapes. From our inception in
                2007, we have delivered exceptional public and private
                environments that are stimulating to occupy and fundamental to
                their surroundings. As a full-service firm, Arki is present on
                projects.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
              {/* Left Image */}
              <div>
                {/* <img
                  src={serviceImg}
                  alt="Service"
                  className="rounded-lg shadow-lg"
                /> */}
              </div>

              {/* Right Columns */}
              <div className="space-y-10">
                {[
                  "Design Approach",
                  "Innovative Solutions",
                  "Project Management",
                ].map((title, idx) => (
                  <div key={idx}>
                    <h3 className="text-xl font-medium text-gray-900">
                      {title}
                    </h3>
                    <p className="text-gray-600 mt-2">
                      We work closely with clients to gain an understanding of
                      your desires both philosophical and practical.
                    </p>
                    <div className="w-5 h-[2px] bg-black mt-4"></div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <p className="text-gray-600 text-lg leading-relaxed">
                As a full-service firm, Arki is present on projects from start
                to finish, ensuring that the ideas conceived in the beginning
                with clients are manifest at the end. We achieve this through
                close collaboration with all members of the project team,
                including consultants and contractors.
              </p>
              <p className="text-gray-600 text-lg leading-relaxed">
                Our innovative solutions have met the wide range of challenges
                that clients face. We achieve this through close collaboration
                with all members of the project team, including consultants,
                contractors, trades and artisans.
              </p>
            </div>

            <div>
              {/* <img
                src={aboutImg}
                alt="About Work"
                className="rounded-lg shadow-lg"
              /> */}
            </div>
          </div>

          {/* Sidebar */}
          <aside className="bg-gray-50 p-8 rounded-lg shadow-lg">
            <h2 className="text-2xl font-semibold mb-6">Our Services</h2>
            <ul className="space-y-4 text-gray-700">
              <li>
                <a href="index.htm" className="hover:text-black">
                  Interior Design
                </a>
              </li>
              <li>
                <a href="exterior-design.html" className="hover:text-black">
                  Exterior Design
                </a>
              </li>
              <li>
                <a
                  href="custom-design.html"
                  className="text-black font-medium underline"
                >
                  Custom Design
                </a>
              </li>
              <li>
                <a href="furniture-deco.html" className="hover:text-black">
                  Furniture &amp; Deco
                </a>
              </li>
              <li>
                <a href="concept-planning.html" className="hover:text-black">
                  Concept Planning
                </a>
              </li>
              <li>
                <a href="project-management.html" className="hover:text-black">
                  Project Management
                </a>
              </li>
            </ul>
          </aside>
        </div>
      </section>

      {/* Black Background Call To Action */}
      <section
        className="relative py-32 text-center text-white  bg-gray-900"
        style={{
          backgroundImage: `url(${bgService})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="container mx-auto px-6 max-w-2xl">
          <h2 className="text-4xl font-semibold tracking-widest mb-6">
            Check Out Our Works
          </h2>
          <p className="text-lg mb-10">
            We work closely with clients to gain an understanding of your
            desires both philosophical and practical.
          </p>
          <a
            href="#"
            className="px-8 py-3 border-2 border-white text-lg tracking-wider hover:bg-white hover:text-black transition"
          >
            View Portfolio
          </a>
        </div>
      </section>
    </div>
  );
};

export default CustomDesign;
