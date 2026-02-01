import React, { useState, useMemo } from 'react';
import {
  ShieldCheck, MapPin, Calendar, Clock, User,
  ChevronRight, ExternalLink, Facebook, Twitter,
  Image as ImageIcon, Award, BookOpen, Camera,
  Server, Database, Wrench, FileCheck, Palette, Mic2,
  X, Sun, Moon // Added Sun and Moon icons
} from 'lucide-react';

// --- MAIN ASSETS ---
import bgImage from './assets/bgImage.png';
import pfp from './assets/profile/pfp.jpg';

// --- WEEK 1 GALLERY ASSETS ---
import w1_1 from './assets/week1/1.jpg';
import w1_2 from './assets/week1/2.jpg';
import w1_3 from './assets/week1/3.jpg';
import w1_4 from './assets/week1/4.jpg';
import w1_5 from './assets/week1/5.jpg';

// --- WEEK 2 ---
import w2_1 from './assets/week2/1.jpg';
import w2_2 from './assets/week2/2.jpg';
import w2_3 from './assets/week2/3.jpg';
import w2_4 from './assets/week2/4.jpg';
import w2_5 from './assets/week2/5.jpg';

// --- WEEK 3 ---
import w3_1 from './assets/week3/1.jpg';
import w3_2 from './assets/week3/2.jpg';
import w3_3 from './assets/week3/3.jpg';
import w3_4 from './assets/week3/4.jpg';
import w3_5 from './assets/week3/5.jpg';

// --- WEEK 4 ---
import w4_1 from './assets/week4/1.jpg';
import w4_2 from './assets/week4/2.jpg';
import w4_3 from './assets/week4/3.jpg';
import w4_4 from './assets/week4/4.jpg';
import w4_5 from './assets/week4/5.jpg';

// --- WEEK 5 ---
import w5_1 from './assets/week5/1.jpg';
import w5_2 from './assets/week5/2.jpg';
import w5_3 from './assets/week5/3.jpg';
import w5_4 from './assets/week5/4.jpg';
import w5_5 from './assets/week5/5.jpg';

// --- WEEK 6 ---
import w6_1 from './assets/week6/1.jpg';
import w6_2 from './assets/week6/2.jpg';
import w6_3 from './assets/week6/3.jpg';
import w6_4 from './assets/week6/4.jpg';

// --- WEEK 7 ---
import w7_1 from './assets/week7/1.jpg';
import w7_2 from './assets/week7/2.jpg';
import w7_3 from './assets/week7/3.jpg';
import w7_4 from './assets/week7/4.jpg';
import w7_5 from './assets/week7/5.jpg';

// --- WEEK 8 ---
import w8_1 from './assets/week8/1.jpg';
import w8_2 from './assets/week8/2.jpg';
import w8_3 from './assets/week8/3.jpg';
import w8_4 from './assets/week8/4.jpg';
import w8_5 from './assets/week8/5.jpg';

// --- WEEK 9 ---
import w9_1 from './assets/week9/1.jpg';
import w9_2 from './assets/week9/2.jpg';
import w9_3 from './assets/week9/3.jpg';
import w9_4 from './assets/week9/4.jpg';
import w9_5 from './assets/week9/5.jpg';

// --- WEEK 10 ---
import w10_1 from './assets/week10/1.jpg';
import w10_2 from './assets/week10/2.jpg';
import w10_3 from './assets/week10/3.jpg';
import w10_4 from './assets/week10/4.jpg';
import w10_5 from './assets/week10/5.jpg';

// --- WEEK 11 ---
import w11_1 from './assets/week11/1.jpg';
import w11_2 from './assets/week11/2.jpg';
import w11_3 from './assets/week11/3.jpg';
import w11_4 from './assets/week11/4.jpg';
import w11_5 from './assets/week11/5.jpg';

// --- WEEK 12 ---
import w12_1 from './assets/week12/1.jpg';
import w12_2 from './assets/week12/2.jpg';
import w12_3 from './assets/week12/3.jpg';
import w12_4 from './assets/week12/4.jpg';
import w12_5 from './assets/week12/5.jpg';
import w12_6 from './assets/week12/6.jpg';
import w12_7 from './assets/week12/7.jpg';
import w12_8 from './assets/week12/8.jpg';

const BloggerOJTProfile = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [selectedWeek, setSelectedWeek] = useState(null); 
  const [previewImage, setPreviewImage] = useState(null); 
  const [isDarkMode, setIsDarkMode] = useState(false); // Dark Mode State

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  // --- TIMELINE DATA ---
  const timelineData = [
    {
      week: "Week 1",
      period: "Aug 20 – Aug 24, 2025",
      title: "Deployment & Security Protocols",
      desc: "Officially assigned to the PI-CAD Department. Reformatted station PCs and started creating SOCARDs.",
      images: [w1_1, w1_2, w1_3, w1_4, w1_5],
      story: "I officially began my On-the-Job Training at the Sorsogon City Police Station under the supervision of PMSG Verly E. Perez. Assigned to the Public Information – Community Affairs and Development (PI-CAD) department, I am responsible for empowering the community through the creation of posters and graphic designs. During my first week, I started the process of creating SOCARDs for our official social media page."
    },
    {
      week: "Week 2",
      period: "Aug 25 – Aug 31, 2025",
      title: "Bacon District Deployment",
      desc: "Deployed to Bacon District Police Station to assist in a seminar. Provided technical support.",
      images: [w2_1, w2_2, w2_3, w2_4, w2_5],
      story: "In my second week, I was deployed to the Bacon District Police Station to assist with a major seminar. My primary task was to ensure the event ran smoothly by setting up the sound and video equipment, arranging the room layout, and assisting the attendees. This deployment helped me learn how to work well in a different environment and handle responsibilities outside the main station."
    },
    {
      week: "Week 3",
      period: "Sep 01 – Sep 07, 2025",
      title: "Seminar Logistics Support",
      desc: "Managed venue setup (tables, chairs, projectors) for police officer seminars.",
      images: [w3_1, w3_2, w3_3, w3_4, w3_5],
      story: "Back at the Sorsogon City Police Station, my co-trainees and I worked together to set up and run a seminar for police officers. We prepared the venue by arranging chairs and tables and setting up the sound system and projectors. We made sure everything was ready before the program started. During the seminar, we provided technical and logistical support, which helped us improve our teamwork and organizational skills."
    },
    {
      week: "Week 4",
      period: "Sep 08 – Sep 14, 2025",
      title: "File Security & Printer Maint.",
      desc: "Cleaned and maintained office printers. Organized confidential digital files.",
      images: [w4_1, w4_2, w4_3, w4_4, w4_5],
      story: "We worked on making SOCARDs for public posts and spent time cleaning and maintaining the office printers so they would stay in good condition. Along with these tasks, we helped organize confidential files and folders on the computers. We sorted everything into the right categories and labeled them properly so the station can find sensitive information easily and keep it secure."
    },
    {
      week: "Week 5",
      period: "Sep 15 – Sep 21, 2025",
      title: "Facility Upkeep & Safety",
      desc: "Prepared venue for seminars. Repainted and labeled safety equipment boxes.",
      images: [w5_1, w5_2, w5_3, w5_4, w5_5],
      story: "We worked together to prepare for another seminar, getting the venue ready by arranging tables and chairs and setting up audio-visual equipment. We also took on a hands-on task by repainting the safety equipment boxes. We cleaned them and applied fresh paint to make sure they are bright, easy to see, and properly labeled for safety."
    },
    {
      week: "Week 6",
      period: "Sep 22 – Sep 30, 2025",
      title: "Community Outreach Flyers",
      desc: "Designed and prepared information flyers for the community.",
      images: [w6_1, w6_2, w6_3, w6_4],
      story: "We took on some very different and rewarding tasks this week. We prepared flyers for the community, making sure the information was clear and easy for everyone to understand. I also continued to help with the technical setup and operations for another seminar. These activities helped us grow by improving our design skills and developing patience in communicating with people."
    },
    {
      week: "Week 7",
      period: "Oct 01 – Oct 15, 2025",
      title: "Recruitment Support",
      desc: "Assisted in distributing application folders for patrol officers.",
      images: [w7_1, w7_2, w7_3, w7_4, w7_5],
      story: "I assisted in distributing application folders and papers for patrol men and women. I supported applicants during their initial interviews at Sorsogon City Hall and helped reformat printers to ensure smooth office operations during this busy recruitment period."
    },
    {
      week: "Week 8",
      period: "Oct 16 – Oct 31, 2025",
      title: "Audit Drill & Hardware Assembly",
      desc: "Prepared documents for the Audit Inspection Drill. Assembled a new PC unit.",
      images: [w8_1, w8_2, w8_3, w8_4, w8_5],
      story: "I participated in different office and technical activities. I helped prepare for and joined the Audit Inspection Drill, ensuring documents were organized. I also assisted in assembling a new PC unit at the PCAD office, gaining hands-on experience with hardware setup. Additionally, I created soft copies of documents to support proper file management."
    },
    {
      week: "Week 9",
      period: "Nov 03 – Nov 15, 2025",
      title: "PCAD Office Management",
      desc: "Assisted in cleaning and decorating the new PCAD Office.",
      images: [w9_1, w9_2, w9_3, w9_4, w9_5],
      story: "I assisted in cleaning and decorating the new PCAD Office to help create a more organized and welcoming work environment. I also helped fill out and process documents, ensuring accuracy and proper organization of records. These tasks allowed me to develop responsibility and attention to detail."
    },
    {
      week: "Week 10",
      period: "Nov 17 – Nov 29, 2025",
      title: "Anti-Criminality Event Support",
      desc: "Provided logistical support for the Anti-Criminality Defense 2.0 event.",
      images: [w10_1, w10_2, w10_3, w10_4, w10_5],
      story: "I assisted during the Anti-Criminality Defense 2.0 event conducted at the Sorsogon Gymnasium. My responsibilities included providing logistical support and assisting in event coordination. In addition, I worked on preparing SOCARDs (Summary of Crime and Accident Reports) for public information purposes."
    },
    {
      week: "Week 11",
      period: "Dec 01 – Dec 18, 2025",
      title: "Seminar Operations",
      desc: "Operated AV presentations and provided onsite support for station seminars.",
      images: [w11_1, w11_2, w11_3, w11_4, w11_5],
      story: "I assisted in setting up and operating a seminar. My tasks included preparing the venue, arranging equipment, and providing on-site support. Aside from this, I was assigned to create SOCARDs for public information posting, which required accuracy and proper organization of data."
    },
    {
      week: "Week 12",
      period: "Jan 05 – Jan 08, 2026",
      title: "Final Output & Documentation",
      desc: "Finalized all SOCARD designs and digitized handwritten logs.",
      images: [w12_1, w12_2, w12_3, w12_4, w12_5, w12_6, w12_7, w12_8],
      story: "I carried out various documentation and technical tasks, including creating SOCARDs, copying handwritten content into digital format, and editing documents using Microsoft Word. I also assisted in preparing and operating audio-visual presentations. This final week marked the completion of my OJT, allowing me to reflect on the skills and discipline I gained."
    }
  ];

  // --- SHUFFLE GALLERY LOGIC ---
  const allGalleryImages = useMemo(() => {
    const combined = timelineData.flatMap(item => item.images || []);
    const shuffled = [...combined];
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
  }, []);

  // --- RENDERERS ---

  const renderHome = () => (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* Hero Section */}
      <article className="bg-white dark:bg-slate-900 p-6 md:p-8 rounded-sm shadow-sm border border-gray-200 dark:border-slate-800 transition-colors duration-300">
        <div className="flex items-center gap-2 text-gray-400 dark:text-slate-500 text-[10px] font-bold uppercase mb-4 tracking-tighter">
          <Calendar size={12} /> January 08, 2026 • <User size={12} /> Jovie O. Dichoso
        </div>
        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-6 hover:text-blue-700 dark:hover:text-blue-400 cursor-pointer leading-tight transition-colors">
          Service Complete: 496 Hours with PI-CAD
        </h2>
        <div className="space-y-4 text-gray-700 dark:text-slate-300 leading-relaxed text-[15px]">
          <p>My internship at the <b>Sorsogon City Police Station</b> has officially concluded. Assigned to the <b>Public Information – Community Affairs and Development (PI-CAD)</b> department, I was responsible for empowering the community through digital media and technical support.</p>
          <div className="my-6 border-4 border-gray-100 dark:border-slate-800 shadow-lg overflow-hidden group">
            <img
              src={bgImage}
              alt="Sorsogon City Police Station"
              className="w-full h-auto group-hover:scale-105 transition-transform duration-700"
            />
            <p className="text-[11px] text-center py-2 bg-gray-50 dark:bg-slate-800 text-gray-500 dark:text-slate-400 italic">Sorsogon City Police Station Facade</p>
          </div>
          <p>From creating <b>SOCARDs</b> to providing logistical support for the <b>Anti-Criminality Defense 2.0</b> event, this experience honed both my technical and organizational skills.</p>
        </div>
        <button onClick={() => setActiveTab('about')} className="mt-6 text-blue-600 dark:text-blue-400 font-bold text-xs uppercase tracking-widest hover:underline">Read More »</button>
      </article>

      {/* 12-WEEK LOG LIST */}
      <article className="bg-white dark:bg-slate-900 p-6 md:p-8 rounded-sm shadow-sm border border-gray-200 dark:border-slate-800 transition-colors duration-300">
        <h3 className="text-sm font-bold text-gray-400 dark:text-slate-500 mb-6 uppercase tracking-widest border-b dark:border-slate-800 pb-2 flex items-center gap-2">
          <FileCheck size={16} className="text-blue-600 dark:text-blue-500" /> Official Weekly Log
        </h3>
        <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-slate-300 dark:before:via-slate-700 before:to-transparent">
          {timelineData.map((item, idx) => (
            <div
              key={idx}
              className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group cursor-pointer"
              onClick={() => setSelectedWeek(item)} 
            >
              {/* Icon/Dot */}
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white dark:border-slate-900 bg-slate-100 dark:bg-slate-800 group-hover:bg-blue-600 group-hover:text-white dark:group-hover:bg-blue-500 text-slate-500 dark:text-slate-400 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10 transition-colors">
                <span className="text-[10px] font-bold">{idx + 1}</span>
              </div>
              
              {/* Content Card with Hover Overlay */}
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 bg-gray-50 dark:bg-slate-800 border border-gray-100 dark:border-slate-700 rounded shadow-sm relative overflow-hidden group transition-colors duration-300">
                {/* Original Content */}
                <div className="relative z-0 group-hover:blur-[1px] transition-all duration-300">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-mono text-[11px] text-blue-600 dark:text-blue-400 font-black uppercase tracking-tight">
                      {item.week} <span className="text-gray-300 dark:text-slate-600 mx-1">|</span> {item.period}
                    </span>
                  </div>
                  <h4 className="font-bold text-gray-800 dark:text-slate-200 uppercase text-xs mb-1">{item.title}</h4>
                  <p className="text-xs text-gray-500 dark:text-slate-400 italic leading-snug line-clamp-2">{item.desc}</p>
                </div>

                {/* Blue Hover Overlay (Updated for Dark Mode) */}
                <div className="absolute inset-0 bg-blue-900/90 dark:bg-blue-600/90 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center z-10 text-white">
                  <span className="text-xs font-bold uppercase tracking-widest mb-1">Read Full Story</span>
                  <div className="w-8 h-0.5 bg-white/50 rounded-full mb-2"></div>
                  <ChevronRight size={16} className="animate-pulse" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </article>
    </div>
  );

  const renderAbout = () => (
    <div className="bg-white dark:bg-slate-900 p-6 md:p-10 rounded-sm shadow-sm border border-gray-200 dark:border-slate-800 animate-in slide-in-from-bottom-4 duration-500 transition-colors duration-300">
      <h2 className="text-3xl font-serif font-bold text-gray-900 dark:text-white mb-8 border-b-2 border-blue-600 inline-block">Profile & Skills</h2>
      <div className="flex flex-col md:flex-row gap-8 mb-10">
        <div className="md:w-1/3 text-center">
          <div className="w-32 h-32 bg-gray-100 dark:bg-slate-800 rounded-full mx-auto mb-4 border-4 border-blue-50 dark:border-slate-700 shadow-md overflow-hidden">
            <img 
              src={pfp} 
              alt="Jovie O. Dichoso" 
              className="w-full h-full object-cover"
            />
          </div>
          <h3 className="font-bold text-xl text-gray-900 dark:text-white">Jovie O. Dichoso</h3>
          <p className="text-xs text-blue-600 dark:text-blue-400 uppercase font-bold mt-1">PI-CAD Technical Intern</p>
        </div>
        <div className="md:w-2/3 prose prose-blue dark:prose-invert max-w-none text-gray-700 dark:text-slate-300">
          <p className="text-sm leading-relaxed">
            I am a student currently completing my On-the-Job Training requirements at the Sorsogon City Police Station. I was assigned to the <span className="font-bold text-gray-900 dark:text-white">Public Information – Community Affairs and Development (PI-CAD)</span> unit.
          </p>
          <p className="text-sm leading-relaxed mt-4">
            Over the course of 12 weeks (August 2025 - January 2026), I rendered a total of <strong>496 Hours</strong>.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Graphic Design */}
        <div className="p-4 bg-gray-50 dark:bg-slate-800 rounded border border-gray-100 dark:border-slate-700 flex gap-4 transition-colors">
          <Palette className="text-blue-600 dark:text-blue-400 shrink-0" />
          <div>
            <h4 className="font-bold text-sm uppercase dark:text-white">Graphic Design</h4>
            <p className="text-xs text-gray-500 dark:text-slate-400 mt-1">Creation of SOCARDs (Summary of Crime and Accident Reports) and community flyers.</p>
          </div>
        </div>
        {/* Hardware Maintenance */}
        <div className="p-4 bg-gray-50 dark:bg-slate-800 rounded border border-gray-100 dark:border-slate-700 flex gap-4 transition-colors">
          <Wrench className="text-blue-600 dark:text-blue-400 shrink-0" />
          <div>
            <h4 className="font-bold text-sm uppercase dark:text-white">Hardware Maintenance</h4>
            <p className="text-xs text-gray-500 dark:text-slate-400 mt-1">Troubleshooting and maintenance of printers.</p>
          </div>
        </div>
        {/* Event Logistics */}
        <div className="p-4 bg-gray-50 dark:bg-slate-800 rounded border border-gray-100 dark:border-slate-700 flex gap-4 transition-colors">
          <Mic2 className="text-blue-600 dark:text-blue-400 shrink-0" />
          <div>
            <h4 className="font-bold text-sm uppercase dark:text-white">Event Logistics</h4>
            <p className="text-xs text-gray-500 dark:text-slate-400 mt-1">Technical setup for seminars and the Anti-Criminality Defense 2.0 event.</p>
          </div>
        </div>
        {/* File Management */}
        <div className="p-4 bg-gray-50 dark:bg-slate-800 rounded border border-gray-100 dark:border-slate-700 flex gap-4 transition-colors">
          <Database className="text-blue-600 dark:text-blue-400 shrink-0" />
          <div>
            <h4 className="font-bold text-sm uppercase dark:text-white">File Management</h4>
            <p className="text-xs text-gray-500 dark:text-slate-400 mt-1">Organizing confidential files and digitizing hard-copy records.</p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderGallery = () => (
    <div className="bg-white dark:bg-slate-900 p-6 md:p-8 rounded-sm shadow-sm border border-gray-200 dark:border-slate-800 animate-in zoom-in-95 duration-500 transition-colors duration-300">
      <div className="flex justify-between items-end mb-8 border-b dark:border-slate-800 pb-4">
        <h2 className="text-3xl font-serif font-bold text-gray-900 dark:text-white flex items-center gap-3">
          <Camera className="text-blue-600 dark:text-blue-400" /> PI-CAD Gallery
        </h2>
        <span className="text-xs text-gray-400 dark:text-slate-500 font-medium uppercase tracking-widest">{allGalleryImages.length} Photos</span>
      </div>
      
      {/* SHUFFLED GALLERY GRID */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {allGalleryImages.map((img, idx) => (
          <div 
            key={idx} 
            className="group relative overflow-hidden aspect-square bg-gray-100 dark:bg-slate-800 border border-gray-200 dark:border-slate-700 cursor-pointer"
            onClick={() => setPreviewImage({ src: img, index: idx, images: allGalleryImages })}
          >
            <img 
              src={img} 
              alt={`Gallery ${idx}`} 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
            />
            <div className="absolute inset-0 bg-blue-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
              <ImageIcon className="text-white drop-shadow-md" size={32} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  return (
    // Top-level container toggles 'dark' class based on state
    <div className={`min-h-screen font-sans transition-colors duration-300 ${isDarkMode ? 'dark bg-slate-950 text-slate-200' : 'bg-[#f4f7f6] text-gray-800'}`}>
      <div className="bg-[#1e40af] dark:bg-blue-900 h-1.5 w-full transition-colors duration-300"></div>

      {/* BLOG HEADER */}
      <header className="bg-white dark:bg-slate-900 border-b border-gray-200 dark:border-slate-800 py-12 shadow-sm transition-colors duration-300">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <div className="relative inline-block mb-6">
            <div className="absolute -inset-1 bg-blue-100 dark:bg-slate-800 rounded-full blur-sm opacity-50"></div>
            <ShieldCheck size={48} className="text-blue-700 dark:text-blue-500 relative" />
          </div>
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-gray-900 dark:text-white tracking-tight leading-none mb-4 uppercase">
            INTERNSHIP
          </h1>
          <p className="text-gray-400 dark:text-slate-500 italic text-sm md:text-lg uppercase tracking-[0.3em]">
            Sorsogon City Police Station
          </p>
        </div>
      </header>

      {/* NAVIGATION */}
      <nav className="bg-white dark:bg-slate-900 border-b border-gray-200 dark:border-slate-800 sticky top-0 z-40 transition-colors duration-300">
        <div className="max-w-5xl mx-auto px-4 flex justify-between items-center">
          {/* Centered Links */}
          <ul className="flex justify-center space-x-10 py-5 text-[11px] font-bold uppercase tracking-widest text-gray-500 dark:text-slate-400 flex-1 ml-10">
            {['home', 'about', 'gallery'].map((tab) => (
              <li
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`${activeTab === tab ? 'text-blue-700 dark:text-blue-400' : 'hover:text-blue-700 dark:hover:text-blue-400'} cursor-pointer transition-colors relative`}
              >
                {tab === 'home' ? 'Home' : tab === 'about' ? 'About Me' : 'Gallery'}
                {activeTab === tab && <div className="absolute -bottom-5 left-0 w-full h-0.5 bg-blue-700 dark:bg-blue-400 animate-in slide-in-from-left-full"></div>}
              </li>
            ))}
          </ul>

          {/* Theme Toggle Button */}
          <button 
            onClick={toggleTheme} 
            className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-slate-800 text-gray-500 dark:text-slate-400 transition-all duration-300"
            aria-label="Toggle Dark Mode"
          >
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-4 py-10 grid grid-cols-1 lg:grid-cols-3 gap-10">
        <main className="lg:col-span-2">
          {activeTab === 'home' && renderHome()}
          {activeTab === 'about' && renderAbout()}
          {activeTab === 'gallery' && renderGallery()}
        </main>

        {/* SIDEBAR */}
        <aside className="space-y-10">
          <div className="bg-white dark:bg-slate-900 p-6 shadow-sm border border-gray-200 dark:border-slate-800 transition-colors duration-300">
            <h3 className="text-[10px] font-black border-b border-gray-100 dark:border-slate-700 pb-3 mb-5 uppercase tracking-widest text-gray-400 dark:text-slate-500">Intern Profile</h3>
            <div className="text-center">
              {/* --- PFP IN SIDEBAR --- */}
              <div className="w-28 h-28 bg-gray-50 dark:bg-slate-800 rounded-full mx-auto mb-4 border border-gray-100 dark:border-slate-700 p-1">
                <img 
                  src={pfp} 
                  alt="Jovie O. Dichoso" 
                  className="w-full h-full rounded-full object-cover"
                />
              </div>
              <p className="font-bold text-gray-900 dark:text-white text-sm uppercase">Jovie O. Dichoso</p>
              <p className="text-xs text-gray-500 dark:text-slate-400 mt-2 italic leading-relaxed">PI-CAD Intern</p>
            </div>
          </div>

          {/* --- SIDEBAR ARCHIVE --- */}
          <div className="bg-white dark:bg-slate-900 p-6 shadow-sm border border-gray-200 dark:border-slate-800 transition-colors duration-300">
            <h3 className="text-[10px] font-black border-b border-gray-100 dark:border-slate-700 pb-3 mb-5 uppercase tracking-widest text-gray-400 dark:text-slate-500">Monthly Archive</h3>
            <ul className="text-xs space-y-2 text-gray-600 dark:text-slate-400 font-medium">
               <li className="flex justify-between hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer"><span>August 2025</span> <span>(40h)</span></li>
               <li className="flex justify-between hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer"><span>September 2025</span> <span>(144h)</span></li>
               <li className="flex justify-between hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer"><span>October 2025</span> <span>(94h)</span></li>
               <li className="flex justify-between hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer"><span>November 2025</span> <span>(89h)</span></li>
               <li className="flex justify-between hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer"><span>December 2025</span> <span>(105h)</span></li>
               <li className="flex justify-between hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer"><span>January 2026</span> <span>(24h)</span></li>
            </ul>
          </div>

          <div className="bg-blue-900 dark:bg-slate-900 p-8 text-center text-white shadow-xl relative overflow-hidden group transition-colors duration-300 border border-transparent dark:border-slate-700">
            <ShieldCheck size={120} className="absolute -right-8 -bottom-8 opacity-10 group-hover:scale-110 transition-transform" />
            <div className="relative z-10">
              <h4 className="text-xs font-bold text-blue-300 dark:text-slate-400 uppercase tracking-widest mb-2">Total Hours</h4>
              <div className="text-5xl font-black mb-1">496</div>
            </div>
          </div>
        </aside>
      </div>

      {/* --- WEEKLY LOG STORY MODAL (SLEEK VERSION) --- */}
      {selectedWeek && (
        <div className="fixed inset-0 z-[100] flex items-end md:items-center justify-center p-4 sm:p-6">
          
          {/* Backdrop with blur */}
          <div 
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity duration-300" 
            onClick={() => setSelectedWeek(null)}
          ></div>

          {/* Modal Panel */}
          <div className="bg-white dark:bg-slate-900 w-full max-w-4xl rounded-2xl shadow-2xl ring-1 ring-black/5 dark:ring-white/10 relative z-10 flex flex-col max-h-[85vh] md:max-h-[90vh] overflow-hidden transform transition-all duration-300 animate-in fade-in zoom-in-95">
            
            {/* Sleek Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100 dark:border-slate-800 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md sticky top-0 z-20">
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-3">
                  <span className="px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-slate-800 text-blue-700 dark:text-blue-400 text-[10px] font-bold uppercase tracking-wider border border-blue-100 dark:border-slate-700">
                    {selectedWeek.week}
                  </span>
                  <span className="text-xs text-slate-400 font-medium flex items-center gap-1">
                    <Calendar size={12} /> {selectedWeek.period}
                  </span>
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-slate-800 dark:text-slate-100 font-serif tracking-tight leading-none mt-1">
                  {selectedWeek.title}
                </h3>
              </div>
              
              <button 
                onClick={() => setSelectedWeek(null)} 
                className="p-2 rounded-full text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all duration-200 focus:outline-none"
              >
                <X size={20} />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto p-6 md:p-10 scrollbar-thin scrollbar-thumb-slate-200 dark:scrollbar-thumb-slate-700 scrollbar-track-transparent">
              
              {/* Gallery Section */}
              {selectedWeek.images && selectedWeek.images.length > 0 && (
                <div className="mb-10">
                  <h4 className="flex items-center gap-2 text-xs font-bold uppercase text-slate-400 dark:text-slate-500 mb-4 tracking-widest">
                    <Camera size={14} className="text-blue-600 dark:text-blue-400" /> 
                    Evidence Gallery
                  </h4>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {selectedWeek.images.map((img, idx) => (
                      <div 
                        key={idx} 
                        className="group relative aspect-square rounded-xl overflow-hidden cursor-zoom-in bg-slate-100 dark:bg-slate-800 shadow-sm ring-1 ring-black/5 dark:ring-white/5"
                        onClick={() => setPreviewImage({ src: img, index: idx, images: selectedWeek.images })}
                      >
                        <img 
                          src={img} 
                          alt={`Evidence ${idx + 1}`} 
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                          loading="lazy"
                        />
                        {/* Hover Overlay */}
                        <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/30 transition-colors duration-300 flex items-center justify-center">
                          <div className="opacity-0 group-hover:opacity-100 transform scale-90 group-hover:scale-100 transition-all duration-300 bg-white/20 backdrop-blur-md p-2 rounded-full text-white border border-white/30 shadow-lg">
                            <ImageIcon size={20} />
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Narrative Section */}
              <div className="relative max-w-3xl">
                <h4 className="flex items-center gap-2 text-xs font-bold uppercase text-slate-400 dark:text-slate-500 mb-3 tracking-widest">
                  <FileCheck size={14} className="text-blue-600 dark:text-blue-400" /> 
                  Field Report
                </h4>
                <div className="prose prose-slate dark:prose-invert max-w-none">
                  <p className="whitespace-pre-line text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                    {selectedWeek.story}
                  </p>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="p-4 md:px-8 md:py-5 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/50 flex justify-end">
              <button 
                onClick={() => setSelectedWeek(null)} 
                className="px-6 py-2.5 rounded-lg bg-slate-900 dark:bg-slate-700 text-white text-sm font-semibold shadow-lg shadow-slate-900/10 dark:shadow-none hover:bg-blue-700 dark:hover:bg-blue-600 hover:-translate-y-0.5 transition-all duration-200"
              >
                Close Log
              </button>
            </div>

          </div>
        </div>
      )}

      {/* --- IMAGE PREVIEW LIGHTBOX --- */}
      {previewImage && (
        <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 bg-black/95 animate-in fade-in duration-200">
          <button onClick={() => setPreviewImage(null)} className="absolute top-4 right-4 text-white/80 hover:text-white bg-black/50 hover:bg-black/70 rounded-full p-2 transition-all z-10">
            <X size={28} />
          </button>
          {previewImage.images.length > 1 && (
            <>
              <button onClick={() => setPreviewImage(prev => ({ ...prev, index: prev.index > 0 ? prev.index - 1 : prev.images.length - 1, src: prev.images[prev.index > 0 ? prev.index - 1 : prev.images.length - 1] }))} className="absolute left-4 text-white/80 hover:text-white bg-black/50 hover:bg-black/70 rounded-full p-3 transition-all z-10">
                <ChevronRight size={32} className="rotate-180" />
              </button>
              <button onClick={() => setPreviewImage(prev => ({ ...prev, index: prev.index < prev.images.length - 1 ? prev.index + 1 : 0, src: prev.images[prev.index < prev.images.length - 1 ? prev.index + 1 : 0] }))} className="absolute right-4 text-white/80 hover:text-white bg-black/50 hover:bg-black/70 rounded-full p-3 transition-all z-10">
                <ChevronRight size={32} />
              </button>
            </>
          )}
          <div className="relative max-w-7xl max-h-[90vh] w-full h-full flex items-center justify-center">
            <img src={previewImage.src} alt="Full Preview" className="max-w-full max-h-full object-contain rounded-lg shadow-2xl" onClick={(e) => e.stopPropagation()} />
            {previewImage.images.length > 1 && (
              <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/70 text-white px-4 py-2 rounded-full text-sm font-mono">
                {previewImage.index + 1} / {previewImage.images.length}
              </div>
            )}
          </div>
          <div className="absolute inset-0 -z-10" onClick={() => setPreviewImage(null)} />
        </div>
      )}

      <footer className="max-w-5xl mx-auto px-4 mt-16 text-center">
        <div className="border-t border-gray-200 dark:border-slate-800 pt-8 flex flex-col items-center">
          <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 dark:text-slate-600">
            Sorsogon City Police Station Internship Dispatch • 2026
          </p>
        </div>
      </footer>
    </div>
  );
};

export default BloggerOJTProfile;