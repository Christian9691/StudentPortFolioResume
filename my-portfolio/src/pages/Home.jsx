import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <section className="page page--home">
      <p className="eyebrow"></p>
      <h1 className="display">
        Hi, I'm <span className="accent">Fabriga</span>.
        <br />I build things that route, render, and respond.
      </h1>
      <p className="lede">
        Back-End developer and CS student focused on React. This site is itself the
        lab assignment: every link you click below swaps components on the client
        with react-router-dom.
      </p>
      <div className="cta-row">
        <Link to="/projects" className="btn btn--primary">
          View my projects
        </Link>
        <Link to="/about" className="btn btn--ghost">
          Read my resume
        </Link>
      </div>
    </section>
  );
}