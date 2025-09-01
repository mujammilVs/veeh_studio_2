import React from 'react';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowLeft, Users, Award, Building, Calendar, Facebook, Linkedin, Twitter } from 'lucide-react';

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [currentPortfolioSlide, setCurrentPortfolioSlide] = useState(0);
  const [currentTeamSlide, setCurrentTeamSlide] = useState(0);
  
  const heroSlides = [
    {
      id: 1,
      image: 'https://images.pexels.com/photos/323705/pexels-photo-323705.jpeg?auto=compress&cs=tinysrgb&w=1600',
      title: 'WE ARE ARKI',
      subtitle: 'Live The Experience'
    },
    {
      id: 2,
      image: 'https://images.pexels.com/photos/271816/pexels-photo-271816.jpeg?auto=compress&cs=tinysrgb&w=1600',
      title: 'Architectural Design',
      subtitle: 'Live The Experience'
    },
    {
      id: 3,
      image: 'https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=1600',
      title: 'Interior Design',
      subtitle: 'Live The Experience'
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  useEffect(() => {
    const interval = setInterval(nextSlide, 5000);
    return () => clearInterval(interval);
  }, []);

  const portfolioProjects = [
    {
      id: 1,
      title: 'Aki Apartment Cambridge',
      category: 'Apartment / Living',
      image: 'https://images.pexels.com/photos/271816/pexels-photo-271816.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: 2,
      title: 'Aki Studio Builds',
      category: 'Building / Studio',
      image: 'https://images.pexels.com/photos/323705/pexels-photo-323705.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: 3,
      title: 'Housing Block Aki Building',
      category: 'Building / Highrise / Planning',
      image: 'https://images.pexels.com/photos/439391/pexels-photo-439391.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: 4,
      title: 'Aki Pavilion Design Interiors',
      category: 'Building / Design / Interiors',
      image: 'https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: 5,
      title: 'Global Aki Terfa',
      category: 'Architecture',
      image: 'https://images.pexels.com/photos/1029599/pexels-photo-1029599.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: 6,
      title: 'Oasis Terraces Aki Projects',
      category: 'Architecture',
      image: 'https://images.pexels.com/photos/2121121/pexels-photo-2121121.jpeg?auto=compress&cs=tinysrgb&w=800'
    }
  ];

  const teamMembers = [
    {
      id: 1,
      name: 'Mildred Reed',
      role: 'Principal Architect',
      image: 'https://images.pexels.com/photos/3769021/pexels-photo-3769021.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 2,
      name: 'Jenny Smith',
      role: 'Interior Designer',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 3,
      name: 'Alan Cooper',
      role: 'Project Manager',
      image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 4,
      name: 'Kimberly Robertson',
      role: 'Senior Architect',
      image: 'https://images.pexels.com/photos/3777943/pexels-photo-3777943.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 5,
      name: 'Lori Mendoza',
      role: 'Landscape Architect',
      image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=400'
    },
    {
      id: 6,
      name: 'David Gibson',
      role: 'Structural Engineer',
      image: 'https://images.pexels.com/photos/2182969/pexels-photo-2182969.jpeg?auto=compress&cs=tinysrgb&w=400'
    }
  ];

  const services = [
    {
      title: 'Architectural Design',
      description: 'We work closely with clients to gain an understanding of your desires both philosophical and practical.',
      icon: Building
    },
    {
      title: 'Building Construction',
      description: 'We work closely with clients to gain an understanding of your desires both philosophical and practical.',
      icon: Users
    },
    {
      title: 'Interior Design',
      description: 'We work closely with clients to gain an understanding of your desires both philosophical and practical.',
      icon: Award
    }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative min-h-screen overflow-hidden">
        {/* Revolution Slider Container */}
        <div className="gdlr-core-revolution-slider-item gdlr-core-item-pdlr gdlr-core-item-pdb">
          <div className="rs-module-wrap" style={{ background: 'transparent', padding: 0, margin: '0px auto' }}>
            <div className="rs-module relative min-h-screen">
              {/* Slides */}
              <div className="rs-slides relative min-h-screen">
                {heroSlides.map((slide, index) => (
                  <div
                    key={slide.id}
                    className={`rs-slide absolute inset-0 transition-opacity duration-1000 ${
                      index === currentSlide ? 'opacity-100' : 'opacity-0'
                    }`}
                  >
                    {/* Background Image */}
                    <img 
                      src={slide.image} 
                      alt={slide.title}
                      className="rev-slidebg absolute inset-0 w-full h-full object-cover"
                    />
                    
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-black bg-opacity-50"></div>
                    
                    {/* Content Layers */}
                    <div className="relative z-10 flex items-center justify-center min-h-screen text-white">
                      <div className="text-center px-6">
                        {/* Decorative Line */}
                        <div className="w-9 h-px bg-white mx-auto mb-8 animate-fade-in-up"></div>
                        
                        {/* Main Title */}
                        <h1 className="text-4xl md:text-6xl font-medium tracking-[8px] mb-8 leading-tight animate-fade-in-up animation-delay-200">
                          {slide.title}
                        </h1>
                        
                        {/* Subtitle */}
                        <p className="text-lg md:text-xl tracking-[3px] font-light animate-fade-in-up animation-delay-400">
                          {slide.subtitle}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Navigation Arrows */}
              <div className="rs-static-layers">
                {/* Left Arrow */}
                <button
                  onClick={prevSlide}
                  className="absolute left-8 bottom-20 z-20 w-8 h-8 flex items-center justify-center text-white hover:opacity-50 transition-opacity duration-200 hidden md:flex"
                >
                  <ArrowLeft size={24} />
                </button>
                
                {/* Right Arrow */}
                <button
                  onClick={nextSlide}
                  className="absolute left-20 bottom-20 z-20 w-8 h-8 flex items-center justify-center text-white hover:opacity-50 transition-opacity duration-200 hidden md:flex"
                >
                  <ArrowRight size={24} />
                </button>
                
                {/* Navigation Background */}
                <div className="absolute left-4 bottom-12 w-40 h-28 bg-black hidden md:block"></div>
                
                {/* Decorative Line */}
                <div className="absolute left-1/2 bottom-40 w-17 h-px bg-white transform -translate-x-1/2 hidden md:block"></div>
              </div>
              
              {/* Bullet Navigation */}
              <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2 z-20">
                {heroSlides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`w-4 h-4 rounded-full border-2 border-white transition-all duration-300 ${
                      index === currentSlide ? 'bg-white' : 'bg-transparent'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Works Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          {/* Portfolio Section with Zigzag Layout */}
          <div className="gdlr-core-pbf-wrapper-content gdlr-core-js">
            <div className="gdlr-core-pbf-wrapper-container clearfix gdlr-core-pbf-wrapper-full-no-space">
              <div className="gdlr-core-pbf-element">
                <div className="gdlr-core-portfolio-item gdlr-core-item-pdb clearfix gdlr-core-portfolio-item-style-modern-no-space gdlr-core-item-pdlr gdlr-core-layout-zigzag" id="gdlr-core-portfolio-73386">
                  <div className="gdlr-core-flexslider flexslider gdlr-core-js-2" data-type="carousel" data-column="3" data-move="1" data-nav="navigation-top" data-nav-parent="self" data-disable-autoslide="1">
                    <div className="gdlr-core-flexslider-custom-nav gdlr-core-style-navigation-top gdlr-core-right-align mb-20 flex justify-end space-x-4" id="div_997d_3">
                      <button 
                        onClick={() => setCurrentPortfolioSlide(Math.max(0, currentPortfolioSlide - 1))}
                        className="icon-arrow-left flex-prev text-gray-400 hover:text-black transition-colors duration-200 text-2xl"
                        id="i_997d_0"
                      >
                        <ArrowLeft size={30} />
                      </button>
                      <button 
                        onClick={() => setCurrentPortfolioSlide(Math.min(portfolioProjects.length - 3, currentPortfolioSlide + 1))}
                        className="icon-arrow-right flex-next text-gray-400 hover:text-black transition-colors duration-200 text-2xl"
                        id="i_997d_1"
                      >
                        <ArrowRight size={30} />
                      </button>
                    </div>
                    
                    {/* Portfolio Grid with Zigzag Layout */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 portfolio-zigzag">
                      {portfolioProjects.slice(currentPortfolioSlide, currentPortfolioSlide + 6).map((project, index) => (
                        <div 
                          key={project.id} 
                          className={`gdlr-core-portfolio-modern group relative overflow-hidden aspect-[7/10] ${
                            index % 3 === 0 ? 'lg:mt-10' : index % 3 === 2 ? 'lg:mt-20' : ''
                          }`}
                        >
                          <div className="gdlr-core-portfolio-thumbnail gdlr-core-media-image gdlr-core-style-title h-full">
                            <div className="gdlr-core-portfolio-thumbnail-image-wrap gdlr-core-zoom-on-hover h-full">
                              <Link to="/portfolio">
                                <img 
                                  src={project.image} 
                                  alt={project.title}
                                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                                <span className="gdlr-core-image-overlay gdlr-core-portfolio-overlay gdlr-core-image-overlay-center-icon gdlr-core-js absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-70 transition-all duration-300">
                                  <span className="gdlr-core-image-overlay-content absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <span className="gdlr-core-portfolio-title gdlr-core-title-font text-white text-xl font-medium tracking-wider text-center">
                                      {project.title}
                                    </span>
                                  </span>
                                </span>
                              </Link>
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

      {/* About Section */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <div className="w-16 h-px bg-black mb-8"></div>
              <h2 className="text-4xl font-light tracking-wider mb-8 leading-relaxed">
                Architecture is about experience, not only visual
              </h2>
              <div className="w-16 h-px bg-black mb-8"></div>
            </div>
            
            <div>
              <p className="text-gray-700 leading-relaxed mb-6">
                Arki Architecture is a New-York-based studio practice focused on modern design, interiors and landscapes. 
                From our inception in 2007, we have delivered exceptional public and private environments that are 
                stimulating to occupy and fundamental to their surroundings. As a full-service firm, Aiki is present 
                on projects from start to finish.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Clients Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Left Image */}
            <div className="lg:order-1">
              <div className="gdlr-core-image-item gdlr-core-item-pdb gdlr-core-center-align gdlr-core-item-pdlr">
                <div className="gdlr-core-image-item-wrap gdlr-core-media-image gdlr-core-image-item-style-rectangle">
                  <img 
                    src="https://images.pexels.com/photos/323776/pexels-photo-323776.jpeg?auto=compress&cs=tinysrgb&w=800" 
                    alt="Architecture workspace" 
                    className="w-full h-auto"
                  />
                </div>
              </div>
            </div>
            
            {/* Right Content */}
            <div className="lg:order-2">
              <div className="gdlr-core-pbf-column-content clearfix gdlr-core-js">
                <div className="gdlr-core-pbf-element">
                  <div className="gdlr-core-title-item gdlr-core-item-pdb clearfix gdlr-core-left-align gdlr-core-title-item-caption-top gdlr-core-item-pdlr">
                    <div className="gdlr-core-title-item-title-wrap">
                      <h3 className="text-4xl font-light tracking-wider mb-8 leading-relaxed">
                        Our Clients.<span className="gdlr-core-title-item-title-divider gdlr-core-skin-divider"></span>
                      </h3>
                    </div>
                  </div>
                </div>
                <div className="gdlr-core-pbf-element">
                  <div className="gdlr-core-icon-list-item gdlr-core-item-pdlr gdlr-core-item-pdb clearfix gdlr-core-left-align gdlr-core-style-1">
                    <ul className="space-y-6">
                      <li className="gdlr-core-skin-divider clearfix">
                        <div className="gdlr-core-icon-list-content-wrap">
                          <span className="gdlr-core-icon-list-content text-lg font-medium tracking-wider text-gray-800">
                            /Green House
                          </span>
                        </div>
                      </li>
                      <li className="gdlr-core-skin-divider clearfix">
                        <div className="gdlr-core-icon-list-content-wrap">
                          <span className="gdlr-core-icon-list-content text-lg font-medium tracking-wider text-gray-800">
                            /The Arkitek
                          </span>
                        </div>
                      </li>
                      <li className="gdlr-core-skin-divider clearfix">
                        <div className="gdlr-core-icon-list-content-wrap">
                          <span className="gdlr-core-icon-list-content text-lg font-medium tracking-wider text-gray-800">
                            /Abu Dhabi Sky
                          </span>
                        </div>
                      </li>
                      <li className="gdlr-core-skin-divider clearfix">
                        <div className="gdlr-core-icon-list-content-wrap">
                          <span className="gdlr-core-icon-list-content text-lg font-medium tracking-wider text-gray-800">
                            /Sydney City Hall
                          </span>
                        </div>
                      </li>
                      <li className="gdlr-core-skin-divider clearfix">
                        <div className="gdlr-core-icon-list-content-wrap">
                          <span className="gdlr-core-icon-list-content text-lg font-medium tracking-wider text-gray-800">
                            /Mazz Project
                          </span>
                        </div>
                      </li>
                      <li className="gdlr-core-skin-divider clearfix">
                        <div className="gdlr-core-icon-list-content-wrap">
                          <span className="gdlr-core-icon-list-content text-lg font-medium tracking-wider text-gray-800">
                            /The DC
                          </span>
                        </div>
                      </li>
                    </ul>
                  </div>
                </div>
                <div className="gdlr-core-pbf-element">
                  <div className="gdlr-core-button-item gdlr-core-item-pdlr gdlr-core-item-pdb gdlr-core-left-align">
                    <Link 
                      to="/about"
                      className="gdlr-core-button gdlr-core-button-transparent gdlr-core-left-align gdlr-core-button-with-border inline-flex items-center space-x-2 border-b-2 border-black pb-2 text-black hover:text-gray-600 hover:border-gray-600 transition-all duration-300 tracking-wider"
                    >
                      <span className="gdlr-core-content">/ All Clients</span>
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {services.map((service, index) => (
              <div key={index} className="text-center">
                <div className="w-24 h-24 mx-auto mb-8 flex items-center justify-center">
                  <service.icon size={48} className="text-gray-800" />
                </div>
                <h3 className="text-xl font-medium mb-4 tracking-wider">{service.title}</h3>
                <p className="text-gray-600 leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="container mx-auto px-6">
          {/* Team Header */}
          <div className="mb-16">
            <div className="w-16 h-px bg-white mx-auto mb-8"></div>
            <h2 className="text-4xl font-light tracking-wider mb-6 text-center">The Team.</h2>
            <div className="text-center">
              <h3 className="text-2xl font-medium text-gray-300 inline-block">
                Only Great People On Board
                <span className="block w-44 h-px bg-white mt-4 mx-auto"></span>
              </h3>
            </div>
          </div>

          {/* Team Carousel */}
          <div className="relative">
            {/* Navigation Controls */}
            <div className="flex justify-end space-x-4 mb-20">
              <button 
                onClick={() => setCurrentTeamSlide(Math.max(0, currentTeamSlide - 1))}
                className="text-gray-400 hover:text-white transition-colors duration-200 text-2xl"
              >
                <ArrowLeft size={30} />
              </button>
              <button 
                onClick={() => setCurrentTeamSlide(Math.min(teamMembers.length - 3, currentTeamSlide + 1))}
                className="text-gray-400 hover:text-white transition-colors duration-200 text-2xl"
              >
                <ArrowRight size={30} />
              </button>
            </div>

            {/* Team Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {teamMembers.slice(currentTeamSlide, currentTeamSlide + 6).map((member) => (
                <div key={member.id} className="group text-center">
                  <div className="relative overflow-hidden mb-6">
                    <Link to="/team">
                      <img 
                        src={member.image} 
                        alt={member.name}
                        className="w-full aspect-square object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-70 transition-all duration-300">
                        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <div className="flex flex-col space-y-4">
                            <a href="#" className="text-white hover:text-gray-300 transition-colors duration-200">
                              <Facebook size={20} />
                            </a>
                            <a href="#" className="text-white hover:text-gray-300 transition-colors duration-200">
                              <Linkedin size={20} />
                            </a>
                            <a href="#" className="text-white hover:text-gray-300 transition-colors duration-200">
                              <Twitter size={20} />
                            </a>
                          </div>
                        </div>
                      </div>
                    </Link>
                  </div>
                  <h4 className="text-xl font-medium tracking-wider">
                    <Link to="/team" className="hover:text-gray-300 transition-colors duration-200">
                      {member.name}
                    </Link>
                  </h4>
                  <p className="text-gray-400">{member.role}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Meet The Team Button */}
          <div className="text-center mt-16">
            <Link 
              to="/team"
              className="inline-flex items-center space-x-2 border-b-2 border-white pb-2 text-white hover:text-gray-300 hover:border-gray-300 transition-all duration-300 tracking-wider text-xl font-medium"
            >
              <span>/ Meet The Team</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-black text-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-light mb-4">24</div>
              <h4 className="text-lg tracking-wider">Years</h4>
              <div className="w-8 h-px bg-white mx-auto mt-4"></div>
            </div>
            <div>
              <div className="text-4xl font-light mb-4">22</div>
              <h4 className="text-lg tracking-wider">Members</h4>
              <div className="w-8 h-px bg-white mx-auto mt-4"></div>
            </div>
            <div>
              <div className="text-4xl font-light mb-4">92</div>
              <h4 className="text-lg tracking-wider">Projects</h4>
              <div className="w-8 h-px bg-white mx-auto mt-4"></div>
            </div>
            <div>
              <div className="text-4xl font-light mb-4">43</div>
              <h4 className="text-lg tracking-wider">Awards</h4>
              <div className="w-8 h-px bg-white mx-auto mt-4"></div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-light tracking-wider mb-8">
                Interested in our services?
              </h2>
              <p className="text-gray-600 leading-relaxed mb-8">
                Join our mailing list to be the first to know about new Arki projects and news.
              </p>
            </div>
            
            <div>
              <h3 className="text-2xl font-medium mb-6 tracking-wider">London</h3>
              <div className="space-y-4 text-gray-600">
                <p>2334 Peterson Street Kingston UK London</p>
                <p>+44 1123-2234-21</p>
                <p>info@arki.com</p>
              </div>
              <div className="w-16 h-px bg-black mt-8"></div>
            </div>
          </div>

          {/* Newsletter */}
          <div className="mt-16">
            <form className="flex max-w-md">
              <input 
                type="email" 
                placeholder="Your Email Address"
                className="flex-1 px-4 py-3 border border-gray-300 focus:outline-none focus:border-black transition-colors duration-200"
              />
              <button 
                type="submit"
                className="px-8 py-3 bg-black text-white hover:bg-gray-800 transition-colors duration-200 tracking-wider"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </section>


      
    </div>
  );
};

export default Home;