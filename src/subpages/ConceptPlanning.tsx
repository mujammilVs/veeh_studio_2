import React from "react";
import {
  ArrowRight,
  Building,
  Home,
  Palette,
  Lightbulb,
  Settings,
  Users,
} from "lucide-react";
import bgslide from "../assets/slider-1.webp";

const ConceptPlanning = () => {
  const services = [
    {
      id: "interior",
      title: "Interior Design",
      icon: Home,
      description:
        "Creating beautiful and functional interior spaces that reflect your personality and lifestyle.",
      features: [
        "Space Planning",
        "Furniture Selection",
        "Color Consultation",
        "Lighting Design",
      ],
    },
    {
      id: "exterior",
      title: "Exterior Design",
      icon: Building,
      description:
        "Designing stunning exteriors that make a lasting impression and enhance curb appeal.",
      features: [
        "Facade Design",
        "Landscape Integration",
        "Material Selection",
        "Sustainable Solutions",
      ],
    },
    {
      id: "custom",
      title: "Custom Design",
      icon: Palette,
      description:
        "Tailored design solutions that meet your unique requirements and vision.",
      features: [
        "Bespoke Solutions",
        "Client Collaboration",
        "Unique Concepts",
        "Personalized Approach",
      ],
    },
    {
      id: "planning",
      title: "Concept Planning",
      icon: Lightbulb,
      description:
        "Comprehensive planning services from initial concept to final implementation.",
      features: [
        "Site Analysis",
        "Feasibility Studies",
        "Design Development",
        "Permit Assistance",
      ],
    },
    {
      id: "management",
      title: "Project Management",
      icon: Settings,
      description:
        "Professional project management ensuring timely and budget-conscious delivery.",
      features: [
        "Timeline Management",
        "Budget Control",
        "Quality Assurance",
        "Client Communication",
      ],
    },
    {
      id: "consultation",
      title: "Design Consultation",
      icon: Users,
      description:
        "Expert consultation services to guide your design decisions and processes.",
      features: [
        "Design Review",
        "Technical Advice",
        "Material Guidance",
        "Process Optimization",
      ],
    },
  ];

  return (
    <div className="pt-20">
      {/* Page Header */}
      <section
        className="py-28 bg-gray-900 text-white text-center"
        style={{
          backgroundImage: `url(${bgslide})`,
          backgroundPosition: "center",
          backgroundSize: "cover",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="container mx-auto px-6">
          <h1 className="text-5xl font-light tracking-wider mb-4">
            Concept Planning
          </h1>
          <p className="text-xl text-gray-300 tracking-wider">
            We're an architecture firm helping growing organizations.
          </p>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            {/* Services Sidebar */}
            <div className="lg:col-span-1">
              <h2 className="text-2xl font-medium mb-8 tracking-wider">
                Our Services
              </h2>
              <nav className="space-y-4">
                {services.map((service) => (
                  <a
                    key={service.id}
                    href={`#${service.id}`}
                    className="block py-3 text-gray-700 hover:text-black transition-colors duration-200 border-b border-gray-200"
                  >
                    {service.title}
                  </a>
                ))}
              </nav>
            </div>

            {/* Main Content */}
            <div className="lg:col-span-2">
              <div className="mb-12">
                <span className="text-gray-500 tracking-wider mb-4 block">
                  Architecture is about experience
                </span>
                <h2 className="text-4xl font-light tracking-wider mb-8 leading-relaxed">
                  We focused on technically complex projects
                </h2>
                <p className="text-gray-700 leading-relaxed">
                  Arki Architecture is a New-York-based studio practice focused
                  on modern design, interiors and landscapes. From our inception
                  in 2007, we have delivered exceptional public and private
                  environments that are stimulating to occupy and fundamental to
                  their surroundings. As a full-service firm, Aiki is present on
                  projects.
                </p>
              </div>

              {/* Service Details */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
                <div>
                  <img
                    src="https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=600"
                    alt="Interior Design"
                    className="w-full aspect-[4/5] object-cover mb-8"
                  />
                </div>

                <div className="space-y-8">
                  <div>
                    <h3 className="text-xl font-medium mb-4 tracking-wider">
                      Design Approach
                    </h3>
                    <p className="text-gray-600 leading-relaxed mb-4">
                      We work closely with clients to gain an understanding of
                      your desires both philosophical and practical.
                    </p>
                    <div className="w-8 h-px bg-black"></div>
                  </div>

                  <div>
                    <h3 className="text-xl font-medium mb-4 tracking-wider">
                      Innovative Solutions
                    </h3>
                    <p className="text-gray-600 leading-relaxed mb-4">
                      We work closely with clients to gain an understanding of
                      your desires both philosophical and practical.
                    </p>
                    <div className="w-8 h-px bg-black"></div>
                  </div>

                  <div>
                    <h3 className="text-xl font-medium mb-4 tracking-wider">
                      Project Management
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      We work closely with clients to gain an understanding of
                      your desires both philosophical and practical.
                    </p>
                  </div>
                </div>
              </div>

              {/* Full Width Content */}
              <div className="mb-12">
                <p className="text-gray-700 leading-relaxed mb-6">
                  As a full-service firm, Inteco is present on projects from
                  start to finish, ensuring that the ideas conceived in the
                  beginning with clients are manifest at the end. We achieve
                  this through close collaboration with all members of the
                  project team, including consultants and contractors.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  Our innovative solutions have met the wide range of challenges
                  that clients face. We achieve this through close collaboration
                  with all members of the project team, including consultants,
                  contractors, trades and artisans.
                </p>
              </div>

              {/* Feature Image */}
              <div>
                <img
                  src="https://images.pexels.com/photos/271816/pexels-photo-271816.jpeg?auto=compress&cs=tinysrgb&w=1200"
                  alt="Modern Interior"
                  className="w-full aspect-[21/9] object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-black text-white text-center">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-light tracking-wider mb-8">
            Check Out Our Works
          </h2>
          <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
            We work closely with clients to gain an understanding of your
            desires both philosophical and practical.
          </p>
          <button className="inline-flex items-center space-x-2 border border-white px-8 py-3 text-white hover:bg-white hover:text-black transition-all duration-300 tracking-wider">
            <span>View Portfolio</span>
          </button>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-light tracking-wider mb-8">
              All Services
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Comprehensive architectural and design services tailored to your
              needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <div
                key={service.id}
                className="group p-8 border border-gray-200 hover:shadow-lg transition-all duration-300"
              >
                <service.icon size={48} className="text-black mb-6" />
                <h3 className="text-xl font-medium mb-4 tracking-wider">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed mb-6">
                  {service.description}
                </p>
                <ul className="space-y-2">
                  {service.features.map((feature, index) => (
                    <li
                      key={index}
                      className="text-sm text-gray-500 flex items-center space-x-2"
                    >
                      <div className="w-1 h-1 bg-black rounded-full"></div>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default ConceptPlanning;
