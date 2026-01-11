import React from 'react';
import { GraduationCap, HeartHandshake, HeartPulse } from 'lucide-react';
import OurWorkBackground from '../../../assets/OurWorkBackground.jpg';

const MissionCard = ({ icon: Icon, title, description }) => {
  return (
    <div className="bg-white bg-opacity-10 backdrop-blur-md backdrop-brightness-50 shadow-inner shadow-[#8A1B6A] rounded-2xl p-6 flex flex-col h-auto border-[#8A1B6A] border-8 hover:scale-y-125 hover:scale-x-110 hover:shadow-2xl hover:shadow-[#8A1B6A] duration-300">
      <div className="flex justify-center mb-4">
        <Icon className="text-white w-16 h-16" />
      </div>
      <div className="flex items-center justify-center mb-4">
        <h2 className="text-white text-4xl font-semibold font-bebas">{title}</h2>
      </div>
      {Array.isArray(description) ? (
        <ul className="text-gray-100 text-opacity-80 flex-grow list-disc list-inside text-xl">
          {description.map((point, index) => (
            <li key={index}>{point}</li>
          ))}
        </ul>
      ) : (
        <p className="text-gray-100 text-opacity-80 flex-grow">{description}</p>
      )}
    </div>
  );
};

const OurMissionSection = () => {
  const missionItems = [
    {
      icon: GraduationCap,
      title: "Educational Outreach",
      description: [
        "Organizing events to raise awareness and discuss vaping risks at schools",
        "Have seminars in schools and online to educate about vaping dangers",
        "Providing brochures and online resources to inform and prevent vaping"
      ]
    },
    {
      icon: HeartHandshake,
      title: "Community Building",
      description: [
        "Building partnerships with local organizations to amplify outreach and foster a united effort against vaping.",
        "Creating support groups and resources to help individuals and families impacted by vaping."
      ]
    },
    {
      icon: HeartPulse,
      title: "Adolescent Growth",
      description: [
        "Providing engaging activities and programs that promote healthy habits and self-esteem.",
        "Encouraging participation in community service and projects to foster responsibility and growth."
      ]
    }
  ];

  return (
    <section
      className="bg-cover bg-center bg-no-repeat py-24"
      style={{ backgroundImage: `url(${OurWorkBackground})` }}
    >
      <div className="container mx-auto px-4">
  <h1 className="text-white text-8xl font-bold text-center mb-8 font-bebas">
          <span
            className="relative inline-block px-6 py-3"
            style={{
              backgroundColor: "transparent",
              borderRadius: "20px",
              textShadow: `
                0 0 10px #8A1B6A,
                0 0 20px #8A1B6A,
                0 0 30px #8A1B6A,
                0 0 40px #8A1B6A
              `,
            }}
          >
            Our Mission
          </span>
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 min-h-96">
          {missionItems.map((item, index) => (
            <MissionCard key={index} {...item} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurMissionSection;
