import React from "react";
import { FaBuilding, FaSuitcase, FaUsers, FaUserPlus } from "react-icons/fa";

const HeroSection = () => {
  const details = [
    {
      id: 1,
      title: "1,23,441",
      subTitle: "Live Job",
      icon: <FaSuitcase />,
    },
    {
      id: 2,
      title: "91220",
      subTitle: "Companies",
      icon: <FaBuilding />,
    },
    {
      id: 3,
      title: "2,34,200",
      subTitle: "Job Seekers",
      icon: <FaUsers />,
    },
    {
      id: 4,
      title: "1,03,761",
      subTitle: "Employers",
      icon: <FaUserPlus />,
    },
  ];
  return (
    <section className="heroSection">
      <div className="container hero-inner">
        <div className="hero-card card">
          <h1>Find a job that suits your interests and skills</h1>
          <p>
            Discover job opportunities that match your skills and passions. Connect
            with employers seeking talent like yours for rewarding careers.
          </p>

          <div className="hero-cta">
            <button className="btn btn-primary">Search Jobs</button>
            <button className="btn btn-ghost">Upload Resume</button>
          </div>

          <div className="stats-row">
            {details.map((element) => (
              <div key={element.id} className="stats-card">
                <div className="icon">{element.icon}</div>
                <div>
                  <div className="value">{element.title}</div>
                  <div className="label">{element.subTitle}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="card hero-image">
          <img src="/heroS.jpg" alt="hero" style={{width:'100%',borderRadius:12,objectFit:'cover'}} />
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
