import FieldLayout from "./FieldLayout";

const FieldContainer = ({ field, isGameEnded, onCellClick }) => {
  return (
    <FieldLayout
      field={field}
      isGameEnded={isGameEnded}
      onCellClick={onCellClick}
    />
  );
};

export default FieldContainer;
