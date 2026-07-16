import React from 'react';

export default function Home(){
  return (
    <section id="home" className="section">
      <div className="bg-container d-flex flex-column justify-content-center">
        <div className="home-img d-flex flex-row justify-content-center">
          <div className="img-box">
            <img src="https://i.im.ge/2025/05/03/vtA0hz.1000060675.jpeg" className="image" alt="Sanjay Francis profile" />
          </div>
        </div>

        <div className="text-center">
          <h1 className="paragraph">Sanjay Francis</h1>
          <h2 className="para">I'm a <span className="heading">FULL STACK DEVELOPER</span></h2>
          <p className="para">A skilled React developer with a strong portfolio, passionate about modern frontend tech. Collaborative and committed to quality—eager to contribute creativity and bring innovative ideas to life.</p>
          <div className="btn-sci">
            <a href="/resume.pdf" className="btn" download="Sanjay_Francis_Resume.pdf">Download CV</a>
          </div>
        </div>
      </div>
    </section>
  )
}
