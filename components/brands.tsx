
import { hm,obey,shopify,lacoste,levis,amazon } from '../assets';

export const brands = [
  { img: hm, name: 'H&M' },
  { img: obey, name: 'Obey' },
  { img: shopify, name: 'Shopify' },
  { img: lacoste, name: 'Lacoste' },
  { img: levis, name: "Levi's" },
  { img: amazon, name: 'Amazon' },
];



const Brands = () => {
  return (
    <section className="brands">
      {brands.map((brand) => (
        <img
          key={brand.name}
          src={brand.img}
          alt={brand.name}
        />
      ))}
    </section>
  );
};

export default Brands;
