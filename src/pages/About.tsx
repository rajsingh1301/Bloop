import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Code, Users, Target, Star, Globe } from 'lucide-react';

const About: React.FC = () => {
  const teamMembers = [
    {
      name: "Alex Johnson",
      role: "Lead Developer",
      image: "https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=300",
      description: "Full-stack developer with 8+ years of experience in modern web technologies."
    },
    {
      name: "Sarah Chen",
      role: "UI/UX Designer",
      image: "https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=300",
      description: "Creative designer passionate about creating intuitive and beautiful user experiences."
    },
    {
      name: "Mike Rodriguez",
      role: "Content Strategist",
      image: "https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=300",
      description: "Expert in content creation and digital marketing with a focus on tech trends."
    }
  ];

  const values = [
    {
      icon: <Code className="h-8 w-8" />,
      title: "Innovation",
      description: "We stay at the forefront of technology, exploring new tools and methodologies to deliver cutting-edge solutions."
    },
    {
      icon: <Users className="h-8 w-8" />,
      title: "Community",
      description: "Building a supportive community where developers, designers, and tech enthusiasts can learn and grow together."
    },
    {
      icon: <Target className="h-8 w-8" />,
      title: "Quality",
      description: "Every piece of content is carefully crafted to provide real value and actionable insights to our readers."
    },
    {
      icon: <Globe className="h-8 w-8" />,
      title: "Accessibility",
      description: "Making technology knowledge accessible to everyone, regardless of their background or experience level."
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 py-16"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex justify-center mb-6">
            <div className="p-4 bg-purple-100 dark:bg-purple-900/30 rounded-full">
              <Heart className="h-12 w-12 text-purple-600 dark:text-purple-400" />
            </div>
          </div>
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            About Our Blog
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
            We're passionate about sharing knowledge, exploring new technologies, and building a community of learners. 
            Our mission is to make complex technical concepts accessible and engaging for everyone.
          </p>
        </motion.div>

        {/* Mission Statement */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white/80 dark:bg-black/20 backdrop-blur-md rounded-2xl p-8 mb-16 shadow-xl border border-white/20 dark:border-gray-700/30"
        >
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6 text-center">
            Our Mission
          </h2>
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <p className="text-lg text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
                In a world where technology evolves rapidly, we believe that knowledge should be shared freely and 
                made accessible to all. Our blog serves as a bridge between complex technical concepts and practical, 
                real-world applications.
              </p>
              <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                Whether you're a seasoned developer, a curious beginner, or someone looking to stay updated with 
                the latest trends, our content is designed to inform, inspire, and empower you on your learning journey.
              </p>
            </div>
            <div className="flex justify-center">
              <img
                src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=500"
                alt="Team collaboration"
                className="rounded-xl shadow-lg max-w-full h-64 object-cover"
              />
            </div>
          </div>
        </motion.div>

        {/* Values */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-12 text-center">
            Our Values
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                className="bg-white/60 dark:bg-black/20 backdrop-blur-md rounded-xl p-6 text-center shadow-lg border border-white/20 dark:border-gray-700/30 hover:shadow-xl transition-all duration-300"
              >
                <div className="flex justify-center mb-4">
                  <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-full text-purple-600 dark:text-purple-400">
                    {value.icon}
                  </div>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Team Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-12 text-center">
            Meet Our Team
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                className="bg-white/80 dark:bg-black/20 backdrop-blur-md rounded-2xl p-6 text-center shadow-xl border border-white/20 dark:border-gray-700/30 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-24 h-24 rounded-full mx-auto mb-4 object-cover border-4 border-purple-100 dark:border-purple-900/30"
                />
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                  {member.name}
                </h3>
                <p className="text-purple-600 dark:text-purple-400 font-medium mb-3">
                  {member.role}
                </p>
                <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                  {member.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl p-8 text-white shadow-xl"
        >
          <h2 className="text-3xl font-bold mb-8 text-center">
            Our Impact
          </h2>
          <div className="grid sm:grid-cols-4 gap-8 text-center">
            <div>
              <div className="flex justify-center mb-2">
                <Star className="h-8 w-8" />
              </div>
              <div className="text-3xl font-bold mb-2">50K+</div>
              <div className="text-purple-100">Monthly Readers</div>
            </div>
            <div>
              <div className="flex justify-center mb-2">
                <Users className="h-8 w-8" />
              </div>
              <div className="text-3xl font-bold mb-2">10K+</div>
              <div className="text-purple-100">Community Members</div>
            </div>
            <div>
              <div className="flex justify-center mb-2">
                <Code className="h-8 w-8" />
              </div>
              <div className="text-3xl font-bold mb-2">200+</div>
              <div className="text-purple-100">Articles Published</div>
            </div>
            <div>
              <div className="flex justify-center mb-2">
                <Globe className="h-8 w-8" />
              </div>
              <div className="text-3xl font-bold mb-2">50+</div>
              <div className="text-purple-100">Countries Reached</div>
            </div>
          </div>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.0 }}
          className="text-center mt-16"
        >
          <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Join Our Journey
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
            Be part of our growing community. Subscribe to stay updated with the latest articles, 
            tutorials, and insights from the world of technology.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-8 py-3 bg-purple-600 hover:bg-purple-700 text-white font-semibold rounded-xl transition-colors duration-200">
              Subscribe to Newsletter
            </button>
            <button className="px-8 py-3 border-2 border-purple-600 text-purple-600 dark:text-purple-400 hover:bg-purple-600 hover:text-white font-semibold rounded-xl transition-all duration-200">
              Follow on Social Media
            </button>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default About;
