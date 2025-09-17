// Update this page (the content is just a fallback if you fail to update the page)

import React, { useState, useCallback, useEffect } from 'react';

const newsImages = [
  '/newsandevents/latest1.jpg',
  '/newsandevents/latest2.jpg',
  '/newsandevents/IMG_1540.jpg',
  '/newsandevents/IMG_1488.jpg',
  '/newsandevents/IMG_1535.jpg',
  '/newsandevents/IMG_1364.jpg',
  '/newsandevents/IMG_1579.jpg',
  '/newsandevents/IMG_1564.jpg',
  '/newsandevents/IMG_1545.jpg',
  '/newsandevents/IMG_1513.jpg',
  '/newsandevents/IMG_1504.jpg',
  '/newsandevents/IMG_1484-Copy.jpg',
  '/newsandevents/IMG_1481-Copy.jpg',
  '/newsandevents/after-iftari-party.jpg',
  '/newsandevents/iftari-party.jpg',
];

const team = [
  {
    name: 'Ahmad Shahzad',
    title: 'Chairman',
    img: '/newsandevents/ahmad_shahzad.jpg',
    linkedin: 'https://www.linkedin.com/in/ahmad-shahzad-cheema-2a696011/'
  },
  {
    name: 'Yamin Virk',
    title: 'Founder & CEO',
    img: '/newsandevents/yamin_virk.jpg',
    linkedin: 'https://www.linkedin.com/in/yamin-virk-4b594a17/'
  },
  {
    name: 'Athar Butt',
    title: 'Business Development',
    img: '/newsandevents/athar_butt.jpg',
    linkedin: 'https://www.linkedin.com/in/matharsaeed?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app&original_referer='
  },
  {
    name: 'Babar Azeem Khan',
    title: 'Senior Developer',
    img: '/newsandevents/babar.jpg',
    linkedin: 'https://www.linkedin.com/in/babar-azeem-a28b15176?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app'
  },
  {
    name: 'Muhammad Dawood Ahmad',
    title: 'Senior Developer',
    img: '/newsandevents/dawood.png',
    linkedin: 'https://www.linkedin.com/in/muhammad-dawood-ahmed-developer/'
  }
];

const Index = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalIdx, setModalIdx] = useState(0);
  const [imgLoading, setImgLoading] = useState(true);

  const openModal = (idx) => {
    setModalIdx(idx);
    setModalOpen(true);
    setImgLoading(true);
  };
  const closeModal = () => setModalOpen(false);

  const showPrev = useCallback(() => {
    setModalIdx((prev) => (prev - 1 + newsImages.length) % newsImages.length);
    setImgLoading(true);
  }, []);
  const showNext = useCallback(() => {
    setModalIdx((prev) => (prev + 1) % newsImages.length);
    setImgLoading(true);
  }, []);

  // Keyboard support
  useEffect(() => {
    if (!modalOpen) return;
    const handleKey = (e) => {
      if (e.key === 'Escape') closeModal();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [modalOpen, showPrev, showNext]);

  return (
    <div className="min-h-screen bg-white pt-20">
      {/* News and Events Heading */}
      <section className="py-16 bg-gradient-to-b from-blue-900/80 to-blue-700/80 text-white text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-6">News and Events</h1>
        <p className="max-w-3xl mx-auto text-lg md:text-xl text-blue-100">
          Explore the latest in our News and Events section, your central hub for staying up-to-date and engaged. From noteworthy updates and announcements to industry insights, we've gathered a curated collection to keep you in the know. Whether it's product releases or discussions on current trends, our dynamic space is designed to provide valuable information for tech enthusiasts, business professionals, and anyone curious about what's happening. Immerse yourself in interesting stories, gain insights, and be part of the conversation in our active community. Join us in navigating the exciting journey ahead by checking out our News and Events section regularly.
        </p>
      </section>

      {/* News Images Gallery */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl font-bold mb-8 text-blue-900">Latest Highlights</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {newsImages.map((src, idx) => (
              <div key={src} className="overflow-hidden rounded-2xl shadow-lg group relative cursor-pointer" onClick={() => openModal(idx)}>
                <img src={src} alt={`News Event ${idx + 1}`} className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-105" loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal for full image with navigation and spinner */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-80 transition-all">
          <button onClick={closeModal} className="absolute top-8 right-8 text-white text-3xl font-bold z-60 bg-black/60 rounded-full px-4 py-2 hover:bg-black/80">&times;</button>
          <button onClick={showPrev} className="absolute left-4 top-1/2 -translate-y-1/2 text-white text-4xl font-bold z-60 bg-black/40 rounded-full px-3 py-2 hover:bg-black/70">&#8592;</button>
          <button onClick={showNext} className="absolute right-4 top-1/2 -translate-y-1/2 text-white text-4xl font-bold z-60 bg-black/40 rounded-full px-3 py-2 hover:bg-black/70">&#8594;</button>
          <div className="flex flex-col items-center justify-center">
            <div className="text-white mb-2 text-sm font-semibold">{modalIdx + 1} / {newsImages.length}</div>
            <div className="relative flex items-center justify-center min-h-[40vh] min-w-[40vw]">
              {imgLoading && (
                <div className="absolute inset-0 flex items-center justify-center z-10">
                  <div className="w-12 h-12 border-4 border-blue-400 border-t-transparent rounded-full animate-spin"></div>
                </div>
              )}
              <img
                src={newsImages[modalIdx]}
                alt="Full News Event"
                className={`max-h-[80vh] max-w-[90vw] rounded-2xl shadow-2xl border-4 border-white ${imgLoading ? 'opacity-0' : 'opacity-100'} transition-opacity duration-300`}
                loading="lazy"
                onLoad={() => setImgLoading(false)}
                draggable={false}
              />
            </div>
          </div>
        </div>
      )}

      {/* Our Team Section */}
      <section className="py-16 bg-gray-50 text-center mb-32">
        <div className="container mx-auto px-4">
          <div className="text-xs font-semibold tracking-widest text-blue-600 mb-2">OUR TEAM</div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-blue-900">Meet With Professional Team</h2>
          <p className="max-w-2xl mx-auto text-lg text-gray-600 mb-12">
            Meet our professional team, experts . With extensive experience and a passion for excellence, we're dedicated to delivering exceptional results.
          </p>
          <div className="flex flex-col md:flex-row justify-center items-center gap-8">
            {team.map(member => (
              <a
                key={member.name}
                href={member.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group block bg-white rounded-3xl shadow-xl p-6 transition-transform duration-300 hover:-translate-y-2 hover:shadow-2xl w-72"
                title={member.name}
              >
                <div className="overflow-hidden rounded-2xl mb-4">
                  <img
                    src={member.img}
                    alt={member.name}
                    className="w-full h-72 object-cover group-hover:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                </div>
                <div className="font-bold text-lg text-blue-900 mb-1 group-hover:text-blue-600">{member.name}</div>
                <div className="text-blue-500 text-sm mb-2">{member.title}</div>
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-blue-700 text-xs underline">View LinkedIn Profile</div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Index;
