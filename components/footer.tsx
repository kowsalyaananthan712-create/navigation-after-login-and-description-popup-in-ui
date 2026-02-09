import { facebook, instagram, twitter, linkedin } from '../assets';
const Images = {
  facebook,
  instagram,
  twitter,
  linkedin,
};

const socialLinks = [
  { name: 'facebook', url: 'https://facebook.com' },
  { name: 'instagram', url: 'https://instagram.com' },
  { name: 'twitter', url: 'https://twitter.com' },
  { name: 'linkedin', url: 'https://linkedin.com' },
] as const;

const Footer = () => {
  return (
    <footer className="footer">
      <h2 className="logo">FASHION</h2>
      <p>Complete your style with awesome clothes from us.</p>

      <div className="social-icons">
        {socialLinks.map((item) => (
          <a
            key={item.name}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src={Images[item.name]}
              alt={item.name}
            />
          </a>
        ))}
      </div>
    </footer>
  );
};

export default Footer;
