import React, { useState } from 'react';

export default function Contact(){
  const [status,setStatus] = useState('');
  const handleSubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const data = Object.fromEntries(fd.entries());
    console.log('Form submitted:',data);
    setStatus('Thanks! Your message has been queued. I will get back to you shortly.');
    e.target.reset();
  };

  return (
    <section id="contact" className="section">
      <div className="bg-container">
        <div className="contact-container">
          <div className="contact-box">
            <h2 className="heading">Let's Work Together</h2>
            <p className="para">Create efficient, collaborative environments where teams ship with confidence.</p>

            <div className="contact-detail">
              <i className="fas fa-phone"></i>
              <div className="detail">
                <p className="para">Phone</p>
                <p className="para">(+91) 63804 27622</p>
              </div>
            </div>

            <div className="contact-detail">
              <i className="fas fa-envelope"></i>
              <div className="detail">
                <p className="para">Email</p>
                <p className="para">sanjayfrancis20@gmail.com</p>
              </div>
            </div>

            <div className="contact-detail">
              <i className="fas fa-map-marker-alt"></i>
              <div className="detail">
                <p className="para">Address</p>
                <p className="para">172/16 Anbu Nagar, 13th Cross,<br/>Crawford, Trichy - 12</p>
              </div>
            </div>
          </div>

          <div className="contact-box">
            <form id="contact-form" onSubmit={handleSubmit}>
              <h2 className="heading">Contact <span>Me!</span></h2>
              <div className="field-box">
                <input type="text" name="name" placeholder="Full Name" required />
                <input type="email" name="email" placeholder="Email Address" required />
                <input type="text" name="phone" placeholder="Phone Number" required />
                <input type="text" name="subject" placeholder="Email Subject" required />
                <textarea name="message" placeholder="Your Message" required></textarea>
              </div>
              <div className="btn-container">
                <button type="submit" className="btn">Send Message</button>
              </div>
              {status && <p id="form-status" className="para" style={{marginTop:10}}>{status}</p>}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
