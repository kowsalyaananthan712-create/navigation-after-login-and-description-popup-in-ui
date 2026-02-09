import { girl } from '../assets';

const Header = () => {
  return (
    <section className="hero">
      <div className="hero-left">
        <h1 className="hero-title">
          LET&apos;S <br />
          EXPLORE <br />
          <span className="highlight">UNIQUE</span> <br />
          CLOTHES.
        </h1>

        <p className="hero-subtitle">
          Live for Influential and Innovative fashion!
        </p>

        <button className="cta-btn">Shop Now</button>
      </div>

      <div className="hero-right">
        <img src={girl} alt="Fashion model" />
      </div>
    </section>
  );
};

export default Header;  
