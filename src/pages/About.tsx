import React from 'react';
import { motion } from 'framer-motion';
import { Award, Users, Globe, Lightbulb, Shield, TrendingUp, Rocket, HeartHandshake, Star, Layers, Code2, Building2 } from 'lucide-react';

const team = [
  {
    name: 'Ahmad Shahzad',
    img: '/newsandevents/ahmad_shahzad.jpg',
    role: 'Chairman',
    linkedin: 'https://www.linkedin.com/in/ahmad-shahzad-cheema-2a696011/'
  },
  {
    name: 'Yamin Virk',
    img: '/newsandevents/yamin_virk.jpg',
    role: 'Founder & CEO',
    linkedin: 'https://www.linkedin.com/in/yamin-virk-4b594a17/'
  },
  {
    name: 'Athar Butt',
    img: '/newsandevents/athar_butt.jpg',
    role: 'Business Development',
    linkedin: 'https://www.linkedin.com/in/matharsaeed?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app&original_referer='
  },
  {
    name: 'Babar Azeem Khan',
    img: '/newsandevents/babar.jpg',
    role: 'Senior Developer',
    linkedin: 'https://www.linkedin.com/in/babar-azeem-a28b15176?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app'
  },
  {
    name: 'Muhammad Dawood Ahmad',
    img: '/newsandevents/dawood.png',
    role: 'Senior Developer',
    linkedin: 'https://www.linkedin.com/in/muhammad-dawood-ahmed-developer/'
  }
];

const highlights = [
  { icon: <Award className="w-8 h-8 text-primary" />, title: 'Award-Winning', desc: 'Recognized for excellence in digital innovation.' },
  { icon: <Rocket className="w-8 h-8 text-accent" />, title: 'Growth Focused', desc: 'Empowering clients to scale and succeed.' },
  { icon: <Users className="w-8 h-8 text-primary" />, title: 'Expert Team', desc: 'Diverse professionals with deep expertise.' },
  { icon: <TrendingUp className="w-8 h-8 text-accent" />, title: 'Proven Results', desc: 'Delivering measurable business impact.' },
  { icon: <HeartHandshake className="w-8 h-8 text-primary" />, title: 'Trusted Partner', desc: 'Long-term relationships built on trust.' },
  { icon: <Star className="w-8 h-8 text-accent" />, title: 'Client Satisfaction', desc: '100+ happy clients worldwide.' },
  { icon: <Layers className="w-8 h-8 text-primary" />, title: 'Comprehensive Solutions', desc: 'End-to-end digital transformation.' },
  { icon: <Code2 className="w-8 h-8 text-accent" />, title: 'Tech Leadership', desc: 'Cutting-edge software and platforms.' },
  { icon: <Building2 className="w-8 h-8 text-primary" />, title: 'Global Presence', desc: 'Serving clients across 4 continents.' },
];

const LinkedinIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...props} viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M19 0h-14c-2.76 0-5 2.24-5 5v14c0 2.76 2.24 5 5 5h14c2.76 0 5-2.24 5-5v-14c0-2.76-2.24-5-5-5zm-11 19h-3v-9h3v9zm-1.5-10.28c-.97 0-1.75-.79-1.75-1.75s.78-1.75 1.75-1.75 1.75.79 1.75 1.75-.78 1.75-1.75 1.75zm15.5 10.28h-3v-4.5c0-1.08-.02-2.47-1.5-2.47-1.5 0-1.73 1.17-1.73 2.39v4.58h-3v-9h2.89v1.23h.04c.4-.75 1.38-1.54 2.84-1.54 3.04 0 3.6 2 3.6 4.59v4.72z" />
  </svg>
);

const About = () => {
  return (
    <div className="min-h-screen pt-20 bg-background text-foreground">
      {/* Hero Section */}
      <motion.section 
        initial={{ opacity: 0, y: 40 }} 
        animate={{ opacity: 1, y: 0 }} 
        transition={{ duration: 0.8, ease: 'easeOut' }}
        className="relative bg-primary text-white py-20 flex items-center justify-center overflow-hidden" 
        style={{backgroundImage: 'url(/newsandevents/latest2.jpg)', backgroundSize: 'cover', backgroundPosition: 'center'}}
      >
        <div className="absolute inset-0 bg-black/70" />
        <div className="relative z-10 text-center max-w-3xl mx-auto">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ delay: 0.2, duration: 0.7 }}
            className="text-4xl md:text-5xl font-extrabold mb-4 drop-shadow-lg"
          >
            About Us
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }} 
            animate={{ opacity: 1, y: 0 }} 
            transition={{ delay: 0.4, duration: 0.7 }}
            className="text-lg md:text-2xl font-medium text-white/90 drop-shadow"
          >
            Avantcore Technologies is an industry-leading digital and telecom specialist, passionate about creating dynamic and engaging digital experiences.
          </motion.p>
        </div>
      </motion.section>

      {/* Highlights Section */}
      <section className="py-12 bg-background">
        <div className="container mx-auto px-4 max-w-6xl">
          <motion.div 
            initial="hidden" 
            whileInView="visible" 
            viewport={{ once: true }}
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8"
          >
            {highlights.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                viewport={{ once: true }}
                className="flex flex-col items-center bg-white rounded-xl p-6 shadow-lg border border-primary/10 text-center hover:shadow-xl transition-all duration-300"
              >
                <div className="mb-3">{item.icon}</div>
                <div className="font-bold text-primary mb-1 text-base">{item.title}</div>
                <div className="text-xs text-foreground/80">{item.desc}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* About Us Overview */}
      <motion.section 
        initial={{ opacity: 0, y: 40 }} 
        whileInView={{ opacity: 1, y: 0 }} 
        transition={{ duration: 0.7, ease: 'easeOut' }}
        viewport={{ once: true }}
        className="py-16 bg-background"
      >
        <div className="container mx-auto px-4 max-w-5xl">
          <h2 className="text-3xl font-bold text-primary mb-6">About Us</h2>
          <p className="text-lg leading-relaxed text-foreground">
            At Avantcore Technology, we're more than just a tech company – we're a collective driven by the belief that technology should empower and enhance the lives of every individual it touches. We thrive on the entrepreneurial spirit and are dedicated to bringing intelligent solutions to global challenges, right to the palm of your hand. Our company is built upon the collective expertise and diverse experiences of our people, our teams. We invest in individuals, knowing that they are the architects of our future. Avantcore is an industry-leading digital and telecom specialist, passionate about creating dynamic and engaging digital experiences. We believe in bringing impact in the world through digital. We have built, invested and worked on multiple innovative and meaningful projects such as Cricket-infotainment related platform, gaming platforms, innovative platforms for making payments, healthcare apps and digital resources for children. We are on our way to becoming a technology powerhouse, on the lookout for exciting opportunities to capitalize on, in order to ride the wave of tech-enabled businesses.
          </p>
        </div>
      </motion.section>

      {/* Our Team */}
      <motion.section 
        initial={{ opacity: 0, y: 40 }} 
        whileInView={{ opacity: 1, y: 0 }} 
        transition={{ duration: 0.7, ease: 'easeOut' }}
        viewport={{ once: true }}
        className="py-16 bg-background pb-8 mb-24"
      >
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-primary mb-2">Meet With Professional Team</h2>
            <p className="text-lg text-foreground">Meet our professional team, experts. With extensive experience and a passion for excellence, we're dedicated to delivering exceptional results.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {team.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="flex flex-col items-center bg-white rounded-2xl p-8 shadow-lg border border-primary/10 hover:shadow-xl transition-all duration-300"
              >
                <img src={member.img} alt={member.name} className="w-40 h-40 object-cover rounded-2xl mb-4 shadow" />
                <div className="text-xl font-bold text-primary mb-1">{member.name}</div>
                {member.role && <div className="text-accent font-semibold text-sm mb-1">{member.role}</div>}
                {member.linkedin && (
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-2 text-blue-600 hover:text-accent transition-colors duration-200"
                    title={`View ${member.name} on LinkedIn`}
                  >
                    <LinkedinIcon className="w-6 h-6" />
                    <span className="sr-only">LinkedIn</span>
                  </a>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>
    </div>
  );
};

export default About;
