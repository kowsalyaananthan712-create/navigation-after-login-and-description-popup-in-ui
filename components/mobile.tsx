import { mobile, appstore, googleplay } from '../assets/';
const DownloadVoucher = () => {
  return (
    <section className="voucher">
      <div className="voucher-content">
        <h2 className="voucher-title">
          DOWNLOAD APP & <br /> GET THE VOUCHER!
        </h2>

        <p className="voucher-text">
          Get 30% off for first transaction using <br />
          Rondovision mobile app for now.
        </p>

        <div className="voucher-buttons">
          <img src={appstore} alt="App Store" />
          <img src={googleplay} alt="Google Play" />
        </div>
      </div>

      <div className="voucher-image">
        <img src={mobile} alt="Mobile App" />
      </div>
    </section>
  );
};

export default DownloadVoucher;
