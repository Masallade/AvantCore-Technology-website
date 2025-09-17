import React from 'react';

const processSteps = [
  {
    title: 'Application',
    img: '/career/application.png',
    desc: 'Scroll through the current openings below and submit your application for the position with the required skills set.'
  },
  {
    title: 'Screening',
    img: '/career/screening.png',
    desc: 'Our Recruitment team will review your application. The expert recruiters at Khaleef will screen your resume and find the best fit for you.'
  },
  {
    title: 'Assessment',
    img: '/career/assesment.png',
    desc: 'We use multiple assessment techniques to understand your fit to the role and to our culture, values and ways of working.'
  },
  {
    title: 'Offer',
    img: '/career/offer.png',
    desc: 'Once the Assessment process will complete for all "qualified" candidates, our recruitment team will review their insights with the Hiring Manager and choose their preferred candidate.'
  }
];

const jobs = [
  {
    title: 'Senior Software Engineer -Full stack',
    location: 'Lahore',
    desc: 'Avantcore Technologies seeks a talented Full Stack Developer responsible for crafting and implementing cutting-edge web applications. Your role involves integrating components and writing robust client/server-side solutions. If you are skilled in web frameworks and thrive in dynamic environments, apply now to shape the future of web development with us.'
  },
  {
    title: 'Geographic Information System (GIS)',
    location: 'Lahore',
    desc: 'Avantcore Technologies is currently seeking a GIS Integration Specialist to spearhead the seamless integration of GIS technology across diverse systems. In this pivotal role, you will be instrumental in harmonizing spatial data with existing workflows, ensuring a smooth and efficient implementation process. If you possess a strong aptitude for GIS implementation and excel in the management of spatial data, we invite you to join us in shaping the future of GIS integration.'
  },
  {
    title: 'Node.js Developer',
    location: 'Lahore',
    desc: 'Join Avantcore Technologies as a Node.js Developer, responsible for building robust server-side applications. Your role involves crafting efficient solutions and collaborating with cross-functional teams. If you are skilled in Node.js development and thrive in dynamic environments, apply now to drive innovation with us.'
  },
  {
    title: 'PHP Developer',
    location: 'Lahore',
    desc: 'Avantcore Technologies is currently seeking a skilled PHP Developer to contribute to the development of dynamic and scalable web solutions. The successful candidate will be responsible for crafting efficient, high-quality code and collaborating closely with multidisciplinary teams. If you possess strong expertise in PHP development and are dedicated to driving innovation in the digital sphere, we invite you to apply and become a valuable part of our team.'
  }
];

const Career = () => {
  return (
    <div className="min-h-screen bg-background text-foreground pt-20">
      {/* Hero Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1">
            <h1 className="text-4xl md:text-5xl font-extrabold text-primary mb-4">Grow With Us</h1>
            <h2 className="text-2xl font-semibold mb-4">Join our extremely talented team</h2>
            <p className="mb-6 text-foreground">
              At Avantcore Technology, we believe in fostering growth – not just for our company, but for every individual who joins our journey. When you choose to partner with us, you're not just investing in a product or service; you're joining a community committed to collective advancement and personal development. In the ever-evolving landscape of technology, staying ahead requires a commitment to continuous learning. At Avantcore Technology, we embrace a culture of curiosity and innovation, encouraging our team members to explore new ideas, technologies, and approaches. We believe that the best ideas are born from collaboration and diversity of thought. At Avantcore Technology, you'll work alongside talented individuals from diverse backgrounds and disciplines, each bringing their unique perspectives and expertise to the table.
            </p>
            <p className="font-semibold text-primary mt-4">Find out what you're capable of at Avantcore Technologies</p>
          </div>
          <div className="flex-1 flex justify-center">
            <img src="/career/career.jpg" alt="Grow With Us" className="max-w-md rounded-2xl shadow-lg border border-primary/10" />
          </div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {processSteps.map((step) => (
              <div key={step.title} className="flex flex-col items-center bg-white rounded-2xl p-8 shadow border border-primary/10">
                <img src={step.img} alt={step.title} className="h-20 w-20 object-contain mb-4" />
                <h3 className="text-lg font-bold text-primary mb-2 tracking-widest uppercase">{step.title}</h3>
                <p className="text-sm text-foreground text-center">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Vacancies */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-extrabold text-primary mb-8">Open Vacancies</h2>
          <div className="space-y-8">
            {jobs.map((job) => (
              <div key={job.title} className="flex flex-col md:flex-row md:items-center bg-background rounded-2xl p-6 shadow border border-primary/10 gap-6">
                <div className="flex-1">
                  <div className="flex flex-col md:flex-row md:items-center gap-2 mb-2">
                    <span className="font-bold text-primary text-lg">{job.title}</span>
                    <span className="text-sm text-accent font-semibold md:ml-4">{job.location}</span>
                  </div>
                  <div className="text-sm text-foreground mb-2"><span className="font-bold text-primary">Description</span></div>
                  <div className="text-sm text-foreground mb-2">{job.desc}</div>
                </div>
                <div className="flex-shrink-0">
                  <button className="bg-primary text-white font-bold px-6 py-3 rounded-xl shadow hover:bg-accent transition">Apply Now</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* General Application CTA */}
      <section className="py-16 bg-background mb-32">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-xl md:text-2xl font-extrabold text-primary mb-4">Think You've Got What It Takes?</h3>
          <p className="mb-6 text-foreground">If you're thinking of working with us, we'd love to hear from you!</p>
          <p className="mb-8 text-foreground">If there isn't a position that fits you just yet, simply join our talent company and upload your CV. Our recruiters always have their eye on our talent register, so if something comes up that matches your profile, we'll be in touch!</p>
          <button className="bg-primary text-white font-bold px-8 py-4 rounded-xl shadow hover:bg-accent transition">Apply Now</button>
        </div>
      </section>
    </div>
  );
};

export default Career; 