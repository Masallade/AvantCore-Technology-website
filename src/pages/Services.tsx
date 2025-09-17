import React from 'react';
import { motion } from 'framer-motion';

// Service data with local images
const services = [
  {
    title: 'Data Migration and Data Cleaning',
    desc: `In the dynamic landscape of business operations, the imperative shift from traditional systems to modern cloud-based solutions is crucial for enhancing efficiency and fostering growth. Cloud Billing Manager stands as a cornerstone, providing all-encompassing data cleaning and migration services to facilitate a seamless transition from legacy systems to the cutting-edge cloud platform.`,
    image: '/data_migration.jpg',
  },
  {
    title: 'Data Management and Analytics',
    desc: `Avantcore Technologies provides comprehensive Data Management and Analytics solutions tailored to optimize your organization's data lifecycle. From collection to analysis, our robust systems empower you to harness the full potential of your data for informed decision-making. With advanced analytics tools and expert guidance, we transform raw data into actionable insights, driving efficiency, innovation, and strategic growth across your business operations.`,
    image: '/data_management.jpg',
  },
  {
    title: 'Custom Software Development',
    desc: `Avantcore Technologies specializes in crafting bespoke software solutions tailored to meet the unique needs of your business. Our dedicated team works closely with you to understand your requirements and deliver innovative, high-quality software that aligns perfectly with your goals. With a focus on scalability, flexibility, and usability, we empower your organization to thrive in today's dynamic digital landscape.`,
    image: '/custom_software.jpg',
  },
  {
    title: 'Application Integration',
    desc: `Avantcore Technologies offers comprehensive Application Integration Solutions tailored to streamline your business processes. With expertise in integrating diverse software systems, we ensure seamless communication and data flow across your organization. Our solutions are designed to enhance efficiency, reduce operational costs, and improve decision-making capabilities. Trust Avantcore to optimize your application ecosystem and drive business success.`,
    image: '/app_integration.jpg',
  },
  {
    title: 'Cloud Solutions',
    desc: `Avantcore Technologies offers cutting-edge Cloud Solutions to drive your organization's digital transformation. From cloud migration to optimization, our expert team ensures seamless integration and secure management of your data and applications. Harness the power of the cloud to enhance flexibility, scalability, and innovation with Avantcore as your trusted partner.`,
    image: '/cloud_solutions.jpg',
  },
  {
    title: 'GIS Integration and Solutions',
    desc: `Avantcore Technologies specializes in Geographic Information System (GIS) integration, leveraging spatial data to drive informed decision-making. Our tailored solutions enable seamless integration of GIS technology into your workflows, unlocking insights and optimizing operations. Trust Avantcore to harness the power of GIS for enhanced efficiency and strategic advantage.`,
    image: '/GIS_integration.jpg',
  },
  {
    title: 'Training and Support',
    desc: `Avantcore Technologies provides comprehensive training and support services to empower your team and maximize the value of our solutions. From onboarding to ongoing assistance, our dedicated support team ensures smooth operations and rapid issue resolution. Trust Avantcore for reliable support and expertise at every stage of your journey.`,
    image: '/training_support.jpg',
  },
];

const fadeLeft = {
  hidden: { opacity: 0, x: -60 },
  visible: { opacity: 1, x: 0 },
};
const fadeRight = {
  hidden: { opacity: 0, x: 60 },
  visible: { opacity: 1, x: 0 },
};
const fadeUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { opacity: 1, y: 0 },
};

const Services = () => {
  return (
    <div className="min-h-screen pt-20 bg-white">
      {/* Hero Section */}
      <section
        className="relative min-h-[50vh] flex items-center justify-center text-center text-white py-24 px-4 overflow-hidden"
        style={{
          background: 'linear-gradient(120deg, #1e293b 60%, #334155 100%)',
        }}
      >
        <div className="absolute inset-0 bg-black/60" aria-hidden="true"></div>
        <div className="relative z-10 max-w-3xl mx-auto">
          <motion.h1 className="text-5xl md:text-6xl font-extrabold mb-4 tracking-tight leading-tight drop-shadow-lg" initial="hidden" animate="visible" variants={fadeUp} transition={{duration:0.8}}>
            Our <span className="text-orange-400">Services</span>
          </motion.h1>
          <motion.p className="text-lg md:text-2xl mb-2 max-w-2xl mx-auto text-blue-100 font-medium drop-shadow-md" initial="hidden" animate="visible" variants={fadeUp} transition={{duration:1, delay:0.2}}>
            Elevate Your Experience With Our Services
          </motion.p>
        </div>
      </section>

      {/* Intro Section */}
      <section className="py-10 bg-white text-center">
        <motion.div initial="hidden" whileInView="visible" viewport={{once:true}} variants={fadeUp} transition={{duration:0.7}}>
          <div className="text-xs font-semibold tracking-widest text-blue-600 mb-2">OUR SERVICES</div>
          <h2 className="text-3xl md:text-4xl font-bold mb-2 text-blue-900">What Service's We Offer</h2>
          <div className="w-16 h-1 mx-auto bg-gradient-to-r from-orange-400 to-blue-500 rounded-full mb-4"></div>
          <p className="max-w-2xl mx-auto text-base md:text-lg text-gray-600">
            Explore our array of services tailored to meet your business needs. We offer solutions to drive your success in today's competitive landscape.
          </p>
        </motion.div>
      </section>

      {/* Services Alternating Grid */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4 space-y-20">
          {services.map((service, idx) => (
            <div key={service.title} className={`flex flex-col md:flex-row items-center md:items-stretch gap-10 md:gap-16 ${idx % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
              <motion.div
                className="md:w-1/2 flex justify-center items-center"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={idx % 2 === 0 ? fadeLeft : fadeRight}
                transition={{ duration: 0.7, delay: 0.1 }}
              >
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full max-w-md rounded-2xl shadow-xl bg-white object-cover"
                  loading="lazy"
                />
              </motion.div>
              <motion.div
                className="md:w-1/2 flex flex-col justify-center"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={idx % 2 === 0 ? fadeRight : fadeLeft}
                transition={{ duration: 0.7, delay: 0.2 }}
              >
                <h3 className="text-2xl md:text-3xl font-bold text-blue-900 mb-4">{service.title}</h3>
                <p className="text-gray-700 text-base md:text-lg leading-relaxed">{service.desc}</p>
              </motion.div>
            </div>
          ))}
        </div>
      </section>

      <motion.section
        className="py-20 bg-white mb-32"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={fadeUp}
      >
        {/* Rest of the component content */}
      </motion.section>
    </div>
  );
};

export default Services;
