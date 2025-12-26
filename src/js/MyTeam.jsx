import React from "react";
import "../css/MyTeam.css";
import Manjhusha from '../Images/Sarang.jpg';
import Nishaa from '../Images/NishaMam1.jpg';
import profile from '../Images/profile.png';
import kishor from '../Images/kishor.jpeg'
import shrikant from '../Images/Shrikant.jpg'
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from 'react'

function MyTeam() {
  useEffect(() => {
    AOS.init({ duration: 2000 })
  }, [])
  return (
    <div>

      <section style={{ padding: "0", width: "100%", maxWidth: "100%" }}>
        <div className="newTeamDiv1" data-aos="zoom-in">
          <div className="newTeamHeading1" data-aos="zoom-in">
            <h1 data-aos="zoom-in" style={{ fontWeight: "bold", fontSize: "35px", }}>LEADERSHIP TEAM</h1>
          </div>
          <div data-aos="zoom-in" className="newteamManDiv">
            <div className="newTeamSubDiv" data-aos="zoom-in">
              <img
                className="newTeamImage"
                src={Nishaa}
                alt=""
              />
              <div className="newTeamheadingdiv" data-aos="zoom-in">
                <h2 style={{ fontSize: "30px" }} data-aos="zoom-in">Nisha Singh</h2>
                <h3 style={{ fontSize: "20px", color: "red" }} data-aos="zoom-in">HR professional & Operations Lead</h3>
                <br />
              </div>
              <div className="infoAboutDirectors" data-aos="zoom-in">
                <p>
                  As a HR professional and Operations Lead with a technical background, I bring a unique blend of analytical skills and people-centric approach to talent management. With five years of experience in talent acquisition,
                  I've honed the ability to identify and attract top-tier candidates across diverse industries. My technical acumen enables me to understand the specific skill sets required for various roles, facilitating efficient recruitment processes.
                  I thrive in fast-paced environments, leveraging both my technical expertise and HR insights to streamline hiring procedures and foster a culture of innovation. Committed to continuous learning, I stay updated on industry trends
                  to ensure effective talent acquisition strategies that drive organizational success
                </p>
              </div>
            </div>
            <div className="newTeamSubDiv" data-aos="zoom-in">
              <img
                className="newTeamImage"
                src={Manjhusha}
                alt=""
              />
              <div className="newTeamheadingdiv" data-aos="zoom-in">
                <h2 style={{ fontSize: "30px" }} data-aos="zoom-in">Sarang Balankhe</h2>
                <h3 style={{ fontSize: "20px", color: "red" }} data-aos="zoom-in">Result-oriented Senior Management Lead</h3>
                <br />
              </div>
              <p className="infoAboutDirectors" data-aos="zoom-in">
                Results-oriented Senior Management leader proven success over 30 years in Telecom Industry (Both at Corporate and Circle level).
                Highly proven track record of working with business heads for cohesive working for seamless Technology Function Delivery.
                Good exposure of international Market as a part of telecom evolution in India in terms of coordination with major international
                vendors and telecom operator.Proficiencies in Project Management,
                System Implementation, Team Building and Team Development.
              </p>
            </div>
          </div>
        </div>



        <div className="newTeamDiv1" data-aos="zoom-in">

          <div data-aos="zoom-in" className="newteamManDiv">
            <div className="newTeamSubDiv" data-aos="zoom-in">
              <img
                className="newTeamImage"
                src={profile}
                alt=""
              />
              <div className="newTeamheadingdiv" data-aos="zoom-in">
                <h2 style={{ fontSize: "30px" }} data-aos="zoom-in">Amol Sonawane</h2>
                <h3 style={{ fontSize: "20px", color: "red" }} data-aos="zoom-in">Dedicated and visionary Art Director</h3>
                <br />
              </div>
              <div className="infoAboutDirectors" data-aos="zoom-in">
                <p>
                  Dedicated and visionary Art Director with over 15 years of rich experience in leading creative teams and delivering exceptional visual solutions across various industries.
                  Adept at combining artistic talent with strategic thinking to conceptualize and execute compelling designs that align with brand objectives. Proven track record of driving projects from inception to completion while exceeding client expectations. Passionate about fostering collaboration and mentoring team members to achieve excellence.

                  Worked for many Feature films, Addfilms, Webseries, Branding design and development for many Reputed companies.


                </p>
              </div>
            </div>
            <div className="newTeamSubDiv" data-aos="zoom-in">
              <img
                className="newTeamImage"
                src={profile}
                alt=""
              />
              <div className="newTeamheadingdiv" data-aos="zoom-in">
                <h2 style={{ fontSize: "30px" }} data-aos="zoom-in">Mohmmad Ubaid</h2>
                <h3 style={{ fontSize: "20px", color: "red" }} data-aos="zoom-in">IT Project Manager</h3>
                <br />
              </div>
              <p className="infoAboutDirectors" data-aos="zoom-in">
                Experienced IT project manager with six years in the industry, adept at leading cross-functional teams and delivering successful projects. Proven track record in IT professional roles, demonstrating strong project management skills and a results-driven approach.
              </p>
            </div>


            <div className="newTeamSubDiv" data-aos="zoom-in">
              <img
                className="newTeamImage"
                src={kishor}
                alt=""
              />
              <div className="newTeamheadingdiv" data-aos="zoom-in">
                <h2 style={{ fontSize: "30px" }} data-aos="zoom-in">Kishor Vasant Potnis</h2>
                <h3 style={{ fontSize: "20px", color: "red" }} data-aos="zoom-in">Qualified Human resource professional And Director of private limited Furniture manufacturing company</h3>
                <br />
              </div>
              <p className="infoAboutDirectors" data-aos="zoom-in">
                Started as a junior officer in Gkw mahindra & mahindra. Then as a Manager-HR in kinetic, Pafco foundry, feetgard etc.
                During the currency of employment
                Deal with human relation and find out to win -win solution in industrial relation, Which has resulted  into the good productivity of workmen and respect,confidence between employee and employer.
                Now the Founder and Director of the well known Modular furniture manufacturing company pvt ltd.Which is having turnover more than fifty coords. The customer base is tyre  one company i. e. Hundai TATA, L&T and Metro etc.
              </p>
            </div>

            <div className="newTeamSubDiv" data-aos="zoom-in">
              <img
                className="newTeamImage"
                src={shrikant}
                alt=""
              />
              <div className="newTeamheadingdiv" data-aos="zoom-in">
                <h2 style={{ fontSize: "30px" }} data-aos="zoom-in">Shrikant Chaphekar</h2>
                <h3 style={{ fontSize: "20px", color: "red" }} data-aos="zoom-in">Freelance Consultant for corporate firms for auditing and
                  training</h3>
                <br />
              </div>
              <p className="infoAboutDirectors" data-aos="zoom-in">
                For past three  years offered consultancy in internal/external audits(as facilitator for
                client) for ISO 27001,GDPR,HIPAA,ISO 22301, ISO 27701,SOC1,SOC2  to 50 clients
                Over 38 years of experience in the IT Industry.
                Implementation, Trainer & Auditor for IT/ITES/Telecom, BFSI, Health sector
                industries.
                Experience in ISO 27001:2013-ISMS, ISO 20000-IT SMS  Re-certification 
                Proficient in IT, Information Security domain, formulation of policies and
                implementation.
                Experienced Training professional with 400+ Hours of sessions delivered (Onsite &
                Virtual) for various topics.
                ISO 27001 Awareness, Lead Implementer, Lead Auditor batches </p>
            </div>

          </div>
        </div>


      </section>
    </div>
  );
}

export default MyTeam;
