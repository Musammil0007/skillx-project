import React from "react";
import "./aboutPlatform.css";
const AboutPlatform = () => {
  return (
    <div className="platform">
      <h1>What You will Get in Our Platform</h1>
      <div class="platform-container">
        <div className="study">
          <div className="study-h">
            <img src="" alt="" />
            <h2>Complete MERN Roadmap</h2>
          </div>
          <p className="study-p">
            <i class="fa-solid fa-check"></i>Step by Step learning path
          </p>
          <p className="study-p">
            <i class="fa-solid fa-check"></i>Bigginner Intermediate Afvanced
          </p>
          <p className="study-p">
            <i class="fa-solid fa-check"></i>clear guidence on what to learn
            next
          </p>
        </div>
        <div className="study">
          <div className="study-h">
            <img src="" alt="" />
            <h2>Video Tutorial</h2>
          </div>
          <ul className="pp">
            <li className="study-p">concept wise vedio lessons</li>
            <li className="study-p">practical explanation</li>
            <li className="study-p">project based learning approach</li>
          </ul>
        </div>
        <div className="study">
          <div className="study-h">
            <img src="" alt="" />
            <h2>PDF Study meterials</h2>
          </div>
          <ul className="pp">
            <li className="study-p">Easy to understand notes</li>
            <li className="study-p">Importent concept explained simply</li>
            <li className="study-p">interview oriented content</li>
          </ul>
        </div>
        <div class="study">
          <div class="study-h">
            <img src="" alt="" />
            <h2>Real Projects</h2>
          </div>
          <ul className="pp">
            <li className="study-p">Mini project for each module</li>
            <li className="study-p">Full-stack MERN projects</li>
            <li className="study-p">Interview oriented content</li>
          </ul>
        </div>
      </div>
      <div class="get-started">
          <h1 style={{ textAlign: "center" }}>
            start your MERN stack journey today
          </h1>
          <a href="#study" class="get">
            Get Started
          </a>
        </div>
    </div>
  );
};

export default AboutPlatform;
