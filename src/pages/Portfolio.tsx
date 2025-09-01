import React, { useState } from "react";
import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import bgslide from "../assets/slider-1.webp";

const Portfolio = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [activeFilter, setActiveFilter] = useState("all");

  const projects = [
    {
      id: 1,
      title: "Aki Apartment Cambridge",
      category: "apartment",
      tags: ["Apartment", "Living"],
      image:
        "https://images.pexels.com/photos/271816/pexels-photo-271816.jpeg?auto=compress&cs=tinysrgb&w=700",
      year: "2024",
    },
    {
      id: 2,
      title: "Aki Studio Builds",
      category: "commercial",
      tags: ["Building", "Studio"],
      image:
        "https://images.pexels.com/photos/323705/pexels-photo-323705.jpeg?auto=compress&cs=tinysrgb&w=700",
      year: "2024",
    },
    {
      id: 3,
      title: "Housing Block Aki Building",
      category: "residential",
      tags: ["Building", "Highrise", "Planning"],
      image:
        "https://images.pexels.com/photos/439391/pexels-photo-439391.jpeg?auto=compress&cs=tinysrgb&w=700",
      year: "2023",
    },
    {
      id: 4,
      title: "Aki Wylerhof Pavilion Design Interiors",
      category: "interior",
      tags: ["Building", "Design", "Interiors"],
      image:
        "https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=700",
      year: "2023",
    },
    {
      id: 5,
      title: "Global Aki Terfa",
      category: "commercial",
      tags: ["Architecture"],
      image:
        "https://images.pexels.com/photos/1029599/pexels-photo-1029599.jpeg?auto=compress&cs=tinysrgb&w=700",
      year: "2024",
    },
    {
      id: 6,
      title: "Oasis Terraces Aki Projects",
      category: "residential",
      tags: ["Architecture"],
      image:
        "https://images.pexels.com/photos/2121121/pexels-photo-2121121.jpeg?auto=compress&cs=tinysrgb&w=700",
      year: "2023",
    },
    {
      id: 7,
      title: "Pine Aki of Renzo Residence",
      category: "residential",
      tags: ["Architecture", "Home", "Interior"],
      image:
        "https://images.pexels.com/photos/280229/pexels-photo-280229.jpeg?auto=compress&cs=tinysrgb&w=700",
      year: "2024",
    },
    {
      id: 8,
      title: "Interior Work Aki Project",
      category: "interior",
      tags: ["Highrise", "Housing"],
      image:
        "https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=700",
      year: "2023",
    },
    {
      id: 9,
      title: "The Aki New-York",
      category: "commercial",
      tags: ["Architecture", "Commercial"],
      image:
        "https://images.pexels.com/photos/374023/pexels-photo-374023.jpeg?auto=compress&cs=tinysrgb&w=700",
      year: "2024",
    },
  ];

  const categories = [
    { id: "all", name: "All Projects" },
    { id: "residential", name: "Residential" },
    { id: "commercial", name: "Commercial" },
    { id: "interior", name: "Interior Design" },
    { id: "apartment", name: "Apartments" },
  ];

  const filteredProjects =
    activeFilter === "all"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

  const nextSlide = () => {
    setCurrentSlide((prev) => Math.min(projects.length - 6, prev + 1));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => Math.max(0, prev - 1));
  };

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
            Portfolio 3 Columns
          </h1>
          <p className="text-xl text-gray-300 tracking-wider">
            No Excerpt, No Space
          </p>
        </div>
      </section>

      {/* Portfolio Section with Navigation */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          {/* Portfolio Section with Zigzag Layout */}
          <div className="gdlr-core-pbf-wrapper-content gdlr-core-js">
            <div className="gdlr-core-pbf-wrapper-container clearfix gdlr-core-pbf-wrapper-full-no-space">
              <div className="gdlr-core-pbf-element">
                <div
                  className="gdlr-core-portfolio-item gdlr-core-item-pdb clearfix gdlr-core-portfolio-item-style-modern-no-space gdlr-core-item-pdlr gdlr-core-layout-zigzag"
                  id="gdlr-core-portfolio-73386"
                >
                  <div
                    className="gdlr-core-flexslider flexslider gdlr-core-js-2"
                    data-type="carousel"
                    data-column="3"
                    data-move="1"
                    data-nav="navigation-top"
                    data-nav-parent="self"
                    data-disable-autoslide="1"
                  >
                    {/* Navigation Controls */}
                    <div
                      className="gdlr-core-flexslider-custom-nav gdlr-core-style-navigation-top gdlr-core-right-align mb-20 flex justify-end space-x-4"
                      id="div_997d_3"
                    >
                      <button
                        onClick={prevSlide}
                        className="icon-arrow-left flex-prev text-gray-400 hover:text-black transition-colors duration-200 text-2xl"
                        id="i_997d_0"
                      >
                        <ArrowLeft size={30} />
                      </button>
                      <button
                        onClick={nextSlide}
                        className="icon-arrow-right flex-next text-gray-400 hover:text-black transition-colors duration-200 text-2xl"
                        id="i_997d_1"
                      >
                        <ArrowRight size={30} />
                      </button>
                    </div>

                    {/* Portfolio Grid with Zigzag Layout */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 portfolio-zigzag">
                      {projects
                        .slice(currentSlide, currentSlide + 9)
                        .map((project, index) => (
                          <div
                            key={project.id}
                            className={`gdlr-core-portfolio-modern group relative overflow-hidden aspect-[7/10] ${
                              index % 3 === 0
                                ? "lg:mt-10"
                                : index % 3 === 2
                                ? "lg:mt-20"
                                : ""
                            }`}
                          >
                            <div className="gdlr-core-portfolio-thumbnail gdlr-core-media-image gdlr-core-style-title h-full">
                              <div className="gdlr-core-portfolio-thumbnail-image-wrap gdlr-core-zoom-on-hover h-full">
                                <a href="#" className="block h-full">
                                  <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                  />
                                  <span className="gdlr-core-image-overlay gdlr-core-portfolio-overlay gdlr-core-image-overlay-center-icon gdlr-core-js absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-70 transition-all duration-300">
                                    <span className="gdlr-core-image-overlay-content absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                      <span className="gdlr-core-portfolio-title gdlr-core-title-font text-white text-xl font-medium tracking-wider text-center px-4">
                                        {project.title}
                                      </span>
                                    </span>
                                  </span>
                                </a>
                              </div>
                            </div>
                          </div>
                        ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 bg-gray-50 border-t">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setActiveFilter(category.id)}
                className={`px-6 py-2 text-sm tracking-wider transition-all duration-200 ${
                  activeFilter === category.id
                    ? "bg-black text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Filtered Portfolio Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                className="group relative overflow-hidden aspect-[4/5]"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-70 transition-all duration-300">
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="text-center text-white">
                      <h4 className="text-xl font-medium mb-2 tracking-wider">
                        {project.title}
                      </h4>
                      <div className="flex items-center justify-center space-x-4 mb-4">
                        <span className="text-sm text-gray-300">
                          {project.year}
                        </span>
                        <ExternalLink
                          size={20}
                          className="cursor-pointer hover:text-gray-300 transition-colors duration-200"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Project Info Overlay */}
                <div className="absolute bottom-0 left-0 right-0 bg-white p-6 transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <h4 className="text-lg font-medium mb-2 tracking-wider">
                    {project.title}
                  </h4>
                  <div className="flex flex-wrap gap-1">
                    {project.tags.map((tag, index) => (
                      <span key={index} className="text-sm text-gray-500">
                        {tag}
                        {index < project.tags.length - 1 && " / "}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Portfolio Stats */}
      <section className="py-20 bg-gray-100">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-light mb-4">92</div>
              <h4 className="text-lg tracking-wider text-gray-700">
                Completed Projects
              </h4>
            </div>
            <div>
              <div className="text-4xl font-light mb-4">43</div>
              <h4 className="text-lg tracking-wider text-gray-700">
                Awards Won
              </h4>
            </div>
            <div>
              <div className="text-4xl font-light mb-4">24</div>
              <h4 className="text-lg tracking-wider text-gray-700">
                Years Experience
              </h4>
            </div>
            <div>
              <div className="text-4xl font-light mb-4">22</div>
              <h4 className="text-lg tracking-wider text-gray-700">
                Team Members
              </h4>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-black text-white text-center">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-light tracking-wider mb-8">
            Start Your Project Today
          </h2>
          <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
            Ready to bring your architectural vision to life? Let's discuss your
            project and create something extraordinary together.
          </p>
          <button className="inline-flex items-center space-x-2 border border-white px-8 py-3 text-white hover:bg-white hover:text-black transition-all duration-300 tracking-wider">
            <span>Get In Touch</span>
          </button>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;
