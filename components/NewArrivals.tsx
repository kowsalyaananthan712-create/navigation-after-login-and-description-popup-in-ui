import { hoodie, coat, tee } from '../assets';

const NewArrivals = () => {
  const arrivals = [
    { img: hoodie, title: 'Hoodies & Sweatshirt' },
    { img: coat, title: 'Coats & Parkas' },
    { img: tee, title: 'Tees & T-Shirt' },
  ];

  return (
    <section className="arrivals">
      <h2 className="arrivals-title">NEW ARRIVALS</h2>

      <div className="arrivals-grid">
        {arrivals.map((item) => (
          <div className="card" key={item.title}>
            <img src={item.img} alt={item.title} />
            <div className="card-content">
              <h3>{item.title}</h3>
              <span>Explore Now!</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default NewArrivals;
