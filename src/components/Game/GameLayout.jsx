import InfoContainer from "./Information/InformationContainer";
import FieldContainer from "./Information/Field/FieldContainer";
import styles from './Game.module.css';





const GameLayout = ({
  field,
  currentPlayer,
  isGameEnded,
  isDraw,
  onCellClick,
  onRestart,
}) => {
  return (
    <div className={styles['game-container']}>
      <InfoContainer
        currentPlayer={currentPlayer}
        isGameEnded={isGameEnded}
        isDraw={isDraw}
      />

      <FieldContainer
        field={field}
        onCellClick={onCellClick}
        isGameEnded={isGameEnded}
      />
      <button onClick={onRestart} className={styles.btn}>
        Начать заново
      </button>
    </div>
  );
};

export default GameLayout;
