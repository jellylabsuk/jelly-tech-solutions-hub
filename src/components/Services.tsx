
import React from 'react';
import { Code, Cloud, Brain, Smartphone, Settings, ArrowRight } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Code,
      title: "Custom Software Development",
      description: "Tailored software solutions that perfectly fit your business needs and scale with your growth.",
      features: ["Full-stack development", "API integration", "Legacy system modernization"]
    },
    {
      icon: Cloud,
      title: "Cloud Infrastructure & DevOps",
      description: "Scalable cloud architecture and automated deployment pipelines for maximum efficiency.",
      features: ["AWS/Azure/GCP", "CI/CD pipelines", "Infrastructure as Code"]
    },
    {
      icon: Brain,
      title: "AI & Machine Learning Solutions",
      description: "Intelligent automation and data-driven insights to transform your business operations.",
      features: ["Predictive analytics", "Natural language processing", "Computer vision"]
    },
    {
      icon: Smartphone,
      title: "Web & Mobile App Development",
      description: "Beautiful, responsive applications that deliver exceptional user experiences across all devices.",
      features: ["React/React Native", "Progressive Web Apps", "Cross-platform solutions"]
    },
    {
      icon: Settings,
      title: "IT Consulting & Support",
      description: "Strategic technology guidance and reliable support to keep your systems running smoothly.",
      features: ["Technology strategy", "Security audits", "24/7 monitoring"]
    }
  ];

  return (
    <section id="services" className="py-20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-l from-purple-200/30 to-transparent rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-r from-blue-200/30 to-transparent rounded-full blur-3xl"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Our{' '}
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Services
            </span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We offer comprehensive IT solutions designed to accelerate your digital transformation 
            and drive sustainable growth.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className="group bg-white/80 backdrop-blur-sm rounded-2xl p-8 border border-gray-200/50 hover:border-purple-300 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2"
            >
              {/* Icon */}
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <service.icon className="w-8 h-8 text-white" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-purple-600 transition-colors duration-300">
                {service.title}
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                {service.description}
              </p>

              {/* Features */}
              <ul className="space-y-2 mb-6">
                {service.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center text-sm text-gray-600">
                    <div className="w-1.5 h-1.5 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full mr-3"></div>
                    {feature}
                  </li>
                ))}
              </ul>

              {/* Learn More */}
              <button className="group/btn inline-flex items-center text-purple-600 font-medium hover:text-purple-700 transition-colors duration-200">
                Learn More
                <ArrowRight className="ml-1 w-4 h-4 group-hover/btn:translate-x-1 transition-transform duration-200" />
              </button>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-full hover:shadow-xl hover:scale-105 transition-all duration-300 cursor-pointer">
            <span>Ready to transform your business?</span>
            <ArrowRight className="ml-2 w-5 h-5" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
