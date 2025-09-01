import React from "react";
import { Clock, User, Folder, MessageCircle, ArrowRight } from "lucide-react";

import bgslide from "../assets/slider-1.webp";

const Blog = () => {
  const blogPosts = [
    {
      id: 1,
      title: "Business With Remote Working",
      excerpt:
        "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.",
      image:
        "https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=800",
      date: "15 Oct 2024",
      author: "John Smith",
      category: "Business",
      tags: ["Architecture", "Business"],
      comments: 0,
    },
    {
      id: 2,
      title: "3 Reasons To Focus On Community-Building",
      excerpt:
        "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.",
      image:
        "https://images.pexels.com/photos/3184639/pexels-photo-3184639.jpeg?auto=compress&cs=tinysrgb&w=800",
      date: "15 Oct 2024",
      author: "John Smith",
      category: "Design",
      tags: ["Interior", "Marketing"],
      comments: 0,
    },
    {
      id: 3,
      title: "Boosting Your Marketing Team",
      excerpt:
        "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.",
      image:
        "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=800",
      date: "15 Oct 2024",
      author: "John Smith",
      category: "Marketing",
      tags: ["Digital", "Manufacturing"],
      comments: 0,
    },
    {
      id: 4,
      title: "How To Improve Your Working From Home",
      excerpt:
        "Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarksgrove right at the coast of the Semantics, a large language ocean.",
      image:
        "https://images.pexels.com/photos/3184306/pexels-photo-3184306.jpeg?auto=compress&cs=tinysrgb&w=800",
      date: "12 Oct 2024",
      author: "John Smith",
      category: "Lifestyle",
      tags: ["Business", "Exterior"],
      comments: 0,
    },
  ];

  const recentPosts = [
    {
      title: "Business With Remote Working",
      date: "15 Oct 2024",
      image:
        "https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=150",
    },
    {
      title: "3 Reasons To Focus On Community-Building",
      date: "15 Oct 2024",
      image:
        "https://images.pexels.com/photos/3184639/pexels-photo-3184639.jpeg?auto=compress&cs=tinysrgb&w=150",
    },
    {
      title: "Boosting Your Marketing Team",
      date: "15 Oct 2024",
      image:
        "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg?auto=compress&cs=tinysrgb&w=150",
    },
  ];

  const categories = [
    { name: "Blog", count: 4 },
    { name: "Insights", count: 2 },
    { name: "Projects", count: 3 },
    { name: "Technology", count: 1 },
  ];

  const tags = [
    "Architecture",
    "Business",
    "Digital",
    "Exterior",
    "Interior",
    "Manufacturing",
    "Marketing",
    "Supply Chain",
    "Technology",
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
            Blog Full Right Sidebar
          </h1>
          <p className="text-xl text-gray-300 tracking-wider">
            Caption Aligned Here
          </p>
        </div>
      </section>

      {/* Blog Content */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap lg:flex-nowrap gap-12">
            {/* Main Content */}
            <div className="w-full lg:w-2/3">
              <div className="space-y-16">
                {blogPosts.map((post) => (
                  <article key={post.id} className="group">
                    <div className="mb-6 overflow-hidden">
                      <img
                        src={post.image}
                        alt={post.title}
                        className="w-full aspect-[21/9] object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>

                    <div>
                      <h2 className="text-3xl font-light tracking-wider mb-6 group-hover:text-gray-600 transition-colors duration-200">
                        <a href="#">{post.title}</a>
                      </h2>

                      <div className="flex flex-wrap gap-6 mb-6 text-sm text-gray-500">
                        <div className="flex items-center space-x-2">
                          <Clock size={16} />
                          <span>{post.date}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <User size={16} />
                          <span>{post.author}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Folder size={16} />
                          <span>{post.category}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <MessageCircle size={16} />
                          <span>{post.comments} comments</span>
                        </div>
                      </div>

                      <p className="text-gray-700 leading-relaxed mb-6">
                        {post.excerpt}
                      </p>

                      <button className="inline-flex items-center space-x-2 text-black hover:text-gray-600 transition-colors duration-200 tracking-wider">
                        <span>Read More</span>
                        <ArrowRight size={16} />
                      </button>
                    </div>
                  </article>
                ))}
              </div>

              {/* Pagination */}
              <div className="flex justify-center space-x-2 mt-16">
                <span className="px-4 py-2 bg-black text-white">1</span>
                <a
                  href="#"
                  className="px-4 py-2 border border-gray-300 text-gray-700 hover:bg-gray-100 transition-colors duration-200"
                >
                  2
                </a>
                <a
                  href="#"
                  className="px-4 py-2 border border-gray-300 text-gray-700 hover:bg-gray-100 transition-colors duration-200"
                >
                  3
                </a>
                <a
                  href="#"
                  className="px-4 py-2 border border-gray-300 text-gray-700 hover:bg-gray-100 transition-colors duration-200"
                >
                  4
                </a>
                <a
                  href="#"
                  className="px-4 py-2 border border-gray-300 text-gray-700 hover:bg-gray-100 transition-colors duration-200"
                >
                  →
                </a>
              </div>
            </div>

            {/* Sidebar */}
            <div className="w-full lg:w-1/3">
              <div className="space-y-12">
                {/* About Widget */}
                <div className="bg-gray-50 p-8">
                  <h3 className="text-xl font-medium mb-6 tracking-wider">
                    Text Widget
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    A wonderful serenity has taken possession of my entire soul,
                    like these sweet mornings of spring which I enjoy with my
                    whole heart. I am alone, and feel the charm of existence.
                  </p>
                </div>

                {/* Recent Articles */}
                <div>
                  <h3 className="text-xl font-medium mb-6 tracking-wider">
                    Recent Articles
                  </h3>
                  <div className="space-y-6">
                    {recentPosts.map((post, index) => (
                      <div key={index} className="flex space-x-4 group">
                        <img
                          src={post.image}
                          alt={post.title}
                          className="w-16 h-16 object-cover flex-shrink-0"
                        />
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 text-sm text-gray-500 mb-2">
                            <Clock size={12} />
                            <span>{post.date}</span>
                          </div>
                          <h4 className="text-sm font-medium text-gray-800 group-hover:text-gray-600 transition-colors duration-200 leading-snug">
                            <a href="#">{post.title}</a>
                          </h4>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tag Cloud */}
                <div>
                  <h3 className="text-xl font-medium mb-6 tracking-wider">
                    Tag Cloud
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {tags.map((tag, index) => (
                      <a
                        key={index}
                        href="#"
                        className="px-3 py-1 text-sm bg-gray-100 text-gray-700 hover:bg-black hover:text-white transition-all duration-200"
                      >
                        {tag}
                      </a>
                    ))}
                  </div>
                </div>

                {/* Categories */}
                <div>
                  <h3 className="text-xl font-medium mb-6 tracking-wider">
                    Post Category
                  </h3>
                  <ul className="space-y-3">
                    {categories.map((category, index) => (
                      <li key={index}>
                        <a
                          href="#"
                          className="flex items-center justify-between py-2 text-gray-700 hover:text-black transition-colors duration-200 border-b border-gray-200"
                        >
                          <span>{category.name}</span>
                          <span className="text-sm text-gray-500">
                            ({category.count})
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;
