export default function About() {
    return (
      <section className="page page--about">
        <img
          src="https://img.freepik.com/premium-vector/male-face-avatar-icon-set-flat-design-social-media-profiles_1281173-3806.jpg?w=2000"
          alt="Fabriga profile avatar"
          className="profile-avatar"
        />
        <p className="eyebrow"></p>
        <h1 className="display">About &amp; Resume</h1>
  
        <p className="lede">
          I'm a Computer Science student focused on front-end engineering and
          building small, well-structured web apps end to end -- from component
          design to a live deployment. I like projects where the interface has
          to stay fast and predictable as it grows.
        </p>
  
        <div className="about-grid">
          <div className="about-block">
            <h2 className="section-title">Skills</h2>
            <ul className="tag-list">
              <li>JavaScript (ES6+)</li>
              <li>React</li>
              <li>react-router-dom</li>
              <li>HTML &amp; CSS</li>
              <li>Git &amp; GitHub</li>
              <li>Vite</li>
            </ul>
          </div>
  
          <div className="about-block">
            <h2 className="section-title">Education</h2>
            <div className="timeline-item">
              <p className="timeline-item__title">BS Computer Science</p>
              <p className="timeline-item__meta">Expected graduation, 2028</p>
              <p>
                Coursework in application development, emerging technologies,
                data structures, and web application architecture.
              </p>
            </div>
          </div>
  
          <div className="about-block">
            <h2 className="section-title">Experience</h2>
            <div className="timeline-item">
              <p className="timeline-item__title">Laboratory Coursework — CCS112</p>
              <p className="timeline-item__meta">Application Development</p>
              <p>
                Built a series of practice apps this term (a product catalog, a
                student directory, and this portfolio site) each focused on a
                different React concept: props, hooks, and now client-side
                routing.
              </p>
            </div>
          </div>
        </div>
      </section>
    );
  }