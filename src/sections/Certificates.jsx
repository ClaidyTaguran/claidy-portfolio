import { useState } from "react";
import { twMerge } from "tailwind-merge";
import Marquee from "../components/Marquee";

const certificates = [
  {
    title: "AVR Assembly Language",
    image: "/assets/certificates/cert1.jpg",
    link: "/assets/certificates/cert1.jpg",
  },
  {
    title: "It Starts with us: Challenge Yourself",
    image: "/assets/certificates/cert2.jpg",
    link: "/assets/certificates/cert2.jpg",
  },
  {
    title: "IMPACT (Innovative Movement of the Philippines Association of Crypto Traders)",
    image: "/assets/certificates/cert3.jpg",
    link: "/assets/certificates/cert3.jpg",
  },
  {
    title: "Basic C Language",
    image: "/assets/certificates/cert4.jpg",
    link: "/assets/certificates/cert4.jpg",
  },
  {
    title: "In Preparation for you Future: Portfolio Workshop",
    image: "/assets/certificates/cert5.jpg",
    link: "/assets/certificates/cert5.jpg",
  },
  {
    title: "Sumobot Workshop: Code, Create, Compete",
    image: "/assets/certificates/cert6.jpg",
    link: "/assets/certificates/cert6.jpg",
  },
  {
    title: "Unleashing Innovation: Exploring Possibilities Through Research Title Design",
    image: "/assets/certificates/cert7.jpg",
    link: "/assets/certificates/cert7.jpg",
  },
  {
    title: "Seminars and Fieldtrip",
    image: "/assets/certificates/cert8.jpg",
    link: "/assets/certificates/cert8.jpg",
  },
  {
    title: "Networking Seminar: Essential Network Configuration Skill Development",
    image: "/assets/certificates/cert9.jpg",
    link: "/assets/certificates/cert9.jpg",
  },
  {
    title: "Creates@UB Sciences Launching and Exhibit",
    image: "/assets/certificates/cert10.jpg",
    link: "/assets/certificates/cert10.jpg",
  },
  {
    title: "Spark & Connect: Building Ideas, Uniting Minds",
    image: "/assets/certificates/cert11.jpg",
    link: "/assets/certificates/cert11.jpg",
  },
  {
    title: "COMPED: Igniting Your Potential",
    image: "/assets/certificates/cert12.jpg",
    link: "/assets/certificates/cert12.jpg",
  },
  {
    title: "On-The-Job Immersion & Training program with Bukolabs Software Development Services",
    image: "/assets/certificates/cert13.jpg",
    link: "/assets/certificates/cert13.jpg",
  },
  {
    title: "Getting Started with AVR Assembly Language",
    image: "/assets/certificates/cert14.jpg",
    link: "/assets/certificates/cert14.jpg",
  },
  {
    title: "SUMOBOT COMPETITION",
    image: "/assets/certificates/cert16.jpg",
    link: "/assets/certificates/cert16.jpg",
  },
  {
    title: "TECHNOCRAFT Sumobot",
    image: "/assets/certificates/cert17.jpg",
    link: "/assets/certificates/cert17.jpg",
  },
  {
    title: "IMPACT Partnership",
    image: "/assets/certificates/cert18.jpg",
    link: "/assets/certificates/cert18.jpg",
  },
  {
    title: "Cryptalk: Crypto & Web3 Education Caravan",
    image: "/assets/certificates/cert19.jpg",
    link: "/assets/certificates/cert19.jpg",
  },
  {
    title: "The Power of Project Management",
    image: "/assets/certificates/cert20.jpg",
    link: "/assets/certificates/cert20.jpg",
  },
  {
    title: "PCB Design Seminar Workshop",
    image: "/assets/certificates/cert21.jpg",
    link: "/assets/certificates/cert21.jpg",
  },
];

const CertificateCard = ({ image, title, onClick }) => (
  <div
    onClick={onClick}
    className={twMerge(
      "relative h-full w-64 cursor-pointer overflow-hidden rounded-xl border p-4 border-gray-50/[.1] bg-gradient-to-r bg-indigo to-storm hover:bg-royal hover-animation"
    )}
  >
    <img
      src={image}
      alt={title}
      className="w-full h-40 object-cover rounded-md shadow"
    />
    <p className="mt-2 text-sm font-medium text-white text-center">{title}</p>
  </div>
);

export default function Certificates() {
  const [selectedCert, setSelectedCert] = useState(null);

  return (
    <div className="items-start mt-25 md:mt-35 c-space" id="certificates">
      <h2 className="text-heading">My Certificates</h2>

      <div className="relative flex flex-col items-center justify-center w-full mt-12 overflow-hidden">
        <Marquee pauseOnHover drag paused={!!selectedCert} className="[--duration:25s]">

          {certificates.map((cert, index) => (
            <CertificateCard
              key={index}
              image={cert.image}
              title={cert.title}
              onClick={() => setSelectedCert(cert)}
            />
          ))}
        </Marquee>

        {/* gradient fade */}
        <div className="absolute inset-y-0 left-0 w-1/4 pointer-events-none bg-gradient-to-r from-primary"></div>
        <div className="absolute inset-y-0 right-0 w-1/4 pointer-events-none bg-gradient-to-l from-primary"></div>
      </div>

      {/* Modal Overlay */}
      {selectedCert && (
  <div
    className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm transition-opacity duration-300 ease-out"
    onClick={() => setSelectedCert(null)}
  >
    <div
  className="relative max-w-3xl w-full mx-4 transform scale-100 opacity-0 animate-fadeInFast"
  onClick={(e) => e.stopPropagation()}
>
<style>
{`
@keyframes fadeInFast {
  from {
    opacity: 0;
    transform: scale(0.96);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}
.animate-fadeInFast {
  animation: fadeInFast 0.3s ease-out forwards;
}
`}
</style>

      <img
        src={selectedCert.link}
        alt={selectedCert.title}
        className="rounded-lg shadow-lg max-h-[80vh] w-full object-contain"
      />
      <button
        className="absolute top-2 right-2 text-white text-2xl font-bold bg-black/50 hover:bg-black/80 rounded-full px-3 py-1 cursor-pointer"
        onClick={() => setSelectedCert(null)}
      >
        ×
      </button>
    </div>
  </div>
)}


    </div>
  );
}
