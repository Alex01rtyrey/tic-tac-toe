import InformationLayout from "./InformationLayout";

const InfoContainer = ({ currentPlayer, isGameEnded, isDraw }) => {
  let statusText;

  if (isDraw === true) {
    statusText = "Ничья";
  } else if (isGameEnded === true) {
    statusText = `Победа: ${currentPlayer}`;
  } else {
    statusText = `Ходит: ${currentPlayer}`;
  }

  return <InformationLayout statusText={statusText} />;
};

export default InfoContainer;
