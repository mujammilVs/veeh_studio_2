import React from 'react';
import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone } from 'lucide-react';

const Team = () => {
  const teamMembers = [
    {
      id: 1,
      name: 'Mildred Reed',
      role: 'Principal Architect',
      bio: 'With over 15 years of experience in architectural design, Mildred leads our design team with vision and expertise.',
      image: 'https://images.pexels.com/photos/3769021/pexels-photo-3769021.jpeg?auto=compress&cs=tinysrgb&w=600',
      email: 'mildred.reed@arki.com',
      phone: '+44 1123-2234-22',
      specialties: ['Sustainable Design', 'Urban Planning', 'Commercial Architecture']
    },
    {
      id: 2,
      name: 'Jenny Smith',
      role: 'Interior Designer',
      bio: 'Jenny brings creativity and attention to detail to every interior project, creating spaces that are both beautiful and functional.',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=600',
      email: 'jenny.smith@arki.com',
      phone: '+44 1123-2234-23',
      specialties: ['Residential Interiors', 'Space Planning', 'Furniture Design']
    },
    {
      id: 3,
      name: 'Alan Cooper',
      role: 'Project Manager',
      bio: 'Alan ensures all projects are delivered on time and within budget while maintaining the highest quality standards.',
      image: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=600',
      email: 'alan.cooper@arki.com',
      phone: '+44 1123-2234-24',
      specialties: ['Project Coordination', 'Client Relations', 'Quality Control']
    },
    {
      id: 4,
      name: 'Kimberly Robertson',
      role: 'Senior Architect',
      bio: 'Kimberly specializes in residential architecture and has a passion for creating homes that tell stories.',
      image: 'https://images.pexels.com/photos/3777943/pexels-photo-3777943.jpeg?auto=compress&cs=tinysrgb&w=600',
      email: 'kimberly.robertson@arki.com',
      phone: '+44 1123-2234-25',
      specialties: ['Residential Design', 'Renovation Projects', 'Historic Preservation']
    },
    {
      id: 5,
      name: 'Lori Mendoza',
      role: 'Landscape Architect',
      bio: 'Lori designs outdoor spaces that complement our architectural projects and enhance the natural environment.',
      image: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=600',
      email: 'lori.mendoza@arki.com',
      phone: '+44 1123-2234-26',
      specialties: ['Landscape Design', 'Garden Planning', 'Environmental Design']
    },
    {
      id: 6,
      name: 'David Gibson',
      role: 'Structural Engineer',
      bio: 'David ensures the structural integrity and safety of all our architectural projects with innovative engineering solutions.',
      image: 'https://images.pexels.com/photos/2182969/pexels-photo-2182969.jpeg?auto=compress&cs=tinysrgb&w=600',
      email: 'david.gibson@arki.com',
      phone: '+44 1123-2234-27',
      specialties: ['Structural Analysis', 'Engineering Design', 'Building Safety']
    }
  ];

  return (
    <div className="pt-20">
      {/* Page Header */}
      <section className="py-24 bg-gray-900 text-white text-center">
        <div className="container mx-auto px-6">
          <h1 className="text-5xl font-light tracking-wider mb-4">Our Team</h1>
          <p className="text-xl text-gray-300 tracking-wider">Meet The People Behind Arki</p>
        </div>
      </section>

      {/* Team Introduction */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-4xl mx-auto mb-16">
            <div className="w-16 h-px bg-black mx-auto mb-8"></div>
            <h2 className="text-4xl font-light tracking-wider mb-8">Only Great People On Board</h2>
            <p className="text-xl text-gray-600 leading-relaxed">
              Our diverse team of architects, designers, and engineers brings together decades of experience and 
              a shared passion for creating exceptional spaces. Each team member contributes unique expertise and 
              perspective to every project.
            </p>
          </div>
        </div>
      </section>

      {/* Team Members Grid */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {teamMembers.map((member) => (
              <div key={member.id} className="bg-white group overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300">
                <div className="relative overflow-hidden">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-full aspect-square object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-70 transition-all duration-300">
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div className="flex space-x-4">
                        <a href="#" className="text-white hover:text-gray-300 transition-colors duration-200">
                          <Facebook size={20} />
                        </a>
                        <a href="#" className="text-white hover:text-gray-300 transition-colors duration-200">
                          <Linkedin size={20} />
                        </a>
                        <a href="#" className="text-white hover:text-gray-300 transition-colors duration-200">
                          <Twitter size={20} />
                        </a>
                        <a href="#" className="text-white hover:text-gray-300 transition-colors duration-200">
                          <Instagram size={20} />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="p-8">
                  <h3 className="text-xl font-medium mb-2 tracking-wider">{member.name}</h3>
                  <p className="text-gray-500 mb-4 tracking-wider">{member.role}</p>
                  <p className="text-gray-600 text-sm leading-relaxed mb-6">{member.bio}</p>
                  
                  <div className="space-y-3 mb-6">
                    <div className="flex items-center space-x-3 text-sm">
                      <Mail size={16} className="text-gray-400" />
                      <a href={`mailto:${member.email}`} className="text-gray-600 hover:text-black transition-colors duration-200">
                        {member.email}
                      </a>
                    </div>
                    <div className="flex items-center space-x-3 text-sm">
                      <Phone size={16} className="text-gray-400" />
                      <a href={`tel:${member.phone}`} className="text-gray-600 hover:text-black transition-colors duration-200">
                        {member.phone}
                      </a>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="text-sm font-medium text-gray-800 mb-3 tracking-wider">SPECIALTIES</h4>
                    <div className="flex flex-wrap gap-2">
                      {member.specialties.map((specialty, index) => (
                        <span 
                          key={index}
                          className="px-3 py-1 bg-gray-100 text-gray-700 text-xs tracking-wider"
                        >
                          {specialty}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Culture */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <img 
                src="https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800" 
                alt="Team at work"
                className="w-full aspect-[4/3] object-cover"
              />
            </div>
            
            <div>
              <div className="w-16 h-px bg-black mb-8"></div>
              <h2 className="text-4xl font-light tracking-wider mb-8">Our Culture & Values</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-medium mb-3 tracking-wider">Innovation</h3>
                  <p className="text-gray-600 leading-relaxed">
                    We embrace new technologies and methodologies to deliver cutting-edge architectural solutions.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-medium mb-3 tracking-wider">Collaboration</h3>
                  <p className="text-gray-600 leading-relaxed">
                    Our team works together seamlessly, combining diverse skills and perspectives for optimal results.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-medium mb-3 tracking-wider">Excellence</h3>
                  <p className="text-gray-600 leading-relaxed">
                    We maintain the highest standards in every project, from initial concept to final delivery.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Join Team CTA */}
      <section className="py-20 bg-black text-white text-center">
        <div className="container mx-auto px-6">
          <h2 className="text-4xl font-light tracking-wider mb-8">Join Our Team</h2>
          <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
            We're always looking for talented individuals who share our passion for exceptional architecture and design.
          </p>
          <button className="inline-flex items-center space-x-2 border border-white px-8 py-3 text-white hover:bg-white hover:text-black transition-all duration-300 tracking-wider">
            <span>View Open Positions</span>
          </button>
        </div>
      </section>
    </div>
  );
};

export default Team;