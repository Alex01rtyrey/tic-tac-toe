import PropTypes from "prop-types";
import styles from './information.module.css';




const InfoLayout = ({ statusText }) => {
  return (
    <div className={styles.info}>
      <p>{statusText}</p>
    </div>
  );
};

InfoLayout.propTypes = {
  statusText: PropTypes.string.isRequired,
};

export default InfoLayout;
