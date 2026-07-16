import React, { useState } from 'react';

const TABS = ['Education', 'Skills', 'Aboutme'];

const SKILL_LOGOS = {
  'HTML5': {
    name: 'HTML5',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original.svg',
    link: 'https://certificates.ccbp.in/intensive/static-website?id=OXKMJMPBRH'
  },
  'CSS': {
    name: 'CSS3',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original.svg',
    link: 'https://certificates.ccbp.in/intensive/responsive-website?id=GSVRCGGZYO'
  },
  'JavaScript': {
    name: 'JavaScript',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg',
    link: 'https://certificates.ccbp.in/intensive/dynamic-web-application?id=RMWDVTZHUN'
  },
  'MySQL': {
    name: 'MySQL',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg',
    link: 'https://certificates.ccbp.in/intensive/introduction-to-databases?id=ZUTYSXFZNO'
  },
  'Node.js': {
    name: 'Node.js',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg',
    link: 'https://certificates.ccbp.in/intensive/node-js?id=FTWMYNXTAF'
  },
  'React.js': {
    name: 'React.js',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg',
    link: 'https://certificates.ccbp.in/intensive/react-js?id=SQZWOZTHEL'
  },
  'Python': {
    name: 'Python',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg',
    link: 'https://certificates.ccbp.in/intensive/programming-foundations?id=XWCPTTFFTI'
  },
  'ES6': {
    name: 'JavaScript ES6',
    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg',
    link: 'https://certificates.ccbp.in/intensive/javascript-essentials?id=ZAODECMJDK'
  }
};

export default function Resume() {
  const [active, setActive] = useState('Education');

  return (
    <section id="resume" className="section">
      <div className="bg-container">
        <div className="resume-container">
          <div className="resume-box">
            <h2 className="heading">Why Hire Me?</h2>
            <p className="para">I align skills, experience, and passion with your product and culture—shipping clean code and collaborating tightly with teams.</p>
            <div className="resume-tabs-container">
              {TABS.map(tab => (
                <button key={tab} className={`resume-btn ${active === tab ? 'active' : ''}`} onClick={() => setActive(tab)} data-target={tab}>{tab}</button>
              ))}
            </div>
          </div>

          <div className="resume-box">
            <div className={`resume-detail Education ${active === 'Education' ? 'active' : ''}`} id="Education">
              <h2 className="heading">My <span>Education</span></h2>
              <p className="para">Continuous learning through formal programs and hands-on building.</p>
              <div className="resume-list">
                <div className="resume-item">
                  <p className="year">2025</p>
                  <h3 className="head">Full Stack Developer</h3>
                  <p className="company para">Online courses platform</p>
                  <p className="para">Certified courses</p>
                </div>
                <div className="resume-item">
                  <p className="year">2021</p>
                  <h3 className="head">Master of Chemistry</h3>
                  <p className="company para">St. Joseph's College</p>
                  <p className="para">Tiruchirappalli</p>
                </div>
                <div className="resume-item">
                  <p className="year">2018</p>
                  <h3 className="head">Bachelor of Chemistry</h3>
                  <p className="company para">St. Joseph's College</p>
                  <p className="para">Tiruchirappalli</p>
                </div>
              </div>
            </div>

            <div className={`resume-detail Skills ${active === 'Skills' ? 'active' : ''}`} id="Skills">
              <h2 className="heading">My <span>Skills</span></h2>
              <p className="para">Core tools I use to build performant, maintainable products.</p>
              <div className="resume-list">
                {Object.keys(SKILL_LOGOS).map(key => {
                  const s = SKILL_LOGOS[key];
                  if (s.link) {
                    return (
                      <a 
                        href={s.link} 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="resume-item skill-card linkable-skill" 
                        key={key}
                        style={{ textDecoration: 'none' }}
                      >
                        <span className="certificate-badge">Cert</span>
                        <img src={s.logo} alt={s.name} className="skill-logo" />
                        <span>{s.name}</span>
                      </a>
                    );
                  }
                  return (
                    <div className="resume-item skill-card" key={key}>
                      <img src={s.logo} alt={s.name} className="skill-logo" />
                      <span>{s.name}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className={`resume-detail Aboutme ${active === 'Aboutme' ? 'active' : ''}`} id="Aboutme">
              <h2 className="heading">My <span>About me</span></h2>
              <p className="para">I love product thinking, clean UI, and making DX delightful.</p>
              <div className="resume-list">
                {[
                  ['Name', 'Sanjay Francis'], ['Gender', 'Male'], ['Age', '28 Years old'], ['Status', 'Single'], ['City', 'Trichy'], ['Nationality', 'Indian'], ['Full time', 'Available'], ['Phone', '(+91) 63804 27622'], ['Email', 'sanjayfrancis20@gmail.com'], ['Languages', 'Tamil, English']
                ].map(([k, v]) => (
                  <div className="resume-item" key={k}><p className="para">{k} : <span>{v}</span></p></div>
                ))}
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
