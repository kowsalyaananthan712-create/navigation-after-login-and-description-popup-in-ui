import { young1 as img1, young2 as img2 } from '../assets';
const YoungsFavourite = () => {
  const favourites = [
    {
      img: img1,
      title: 'Trending on instagram',
    },
    {
      img: img2,
      title: 'All Under $40',
    },
  ];

  return (
    <section className="youngs">
      <h2 className="youngs-title">Young’s Favourite</h2>

      <div className="youngs-grid">
        {favourites.map((item) => (
          <div className="young-card" key={item.title}>
            <img src={item.img} alt={item.title} />
            <div className="young-content">
              <h3>{item.title}</h3>
              <span>Explore Now!</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default YoungsFavourite;
