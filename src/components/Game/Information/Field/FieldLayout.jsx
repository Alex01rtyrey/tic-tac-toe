import PropTypes from "prop-types";
import styles from './Field.module.css';


const FieldLayout = ({ field, onCellClick, isGameEnded }) => {
  return (
    <div className={styles.field}>
      {field.map((cell, index) => (
        <button
          className="cell"
          key={index}
          onClick={() => onCellClick(index)}
          disabled={isGameEnded || cell !== ""}
        >
          {cell}
        </button>
      ))}
    </div>
  );
};
export default FieldLayout;

FieldLayout.propTypes = {
  field: PropTypes.arrayOf(PropTypes.string).isRequired,
  isGameEnded: PropTypes.bool.isRequired,
  onCellClick: PropTypes.func.isRequired,
};
