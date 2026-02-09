
import {banner} from '../assets/';

const PaydayBanner = () => {
  return (
    <section className="payday-banner">
      <div className="banner-left">
        <img src={banner} alt="Payday Sale Model" />
      </div>

      <div className="banner-right">
        <div className="badge">PAYDAY</div>
        <h1>SALE NOW</h1>

        <p className="desc">
          Spend minimal $100 get 30% off <br />
          voucher code for your next purchase
        </p>

        <p className="date">
          <strong>1 June – 10 June 2021</strong>
        </p>

        <p className="terms">*Terms & Conditions apply</p>

        <button className="shop-btn">SHOP NOW</button>
      </div>
    </section>
  );
};

export default PaydayBanner;
