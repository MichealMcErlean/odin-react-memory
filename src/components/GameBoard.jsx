import {Card} from './Card.jsx'
import {ScoreBoard} from './ScoreBoard.jsx'
import '../styles/GameBoard.css'

export function GameBoard({images}) {

  const cardsArray = [];
  images.forEach(pair => {
    let newCard = <Card key={pair.name} pair={pair}/>;
    cardsArray.push(newCard);
  })

  return (
    <div className="gameboard">
      <div className="rules">
        <p>Click a picture, and they shuffle! See how many you can click in a row without repeating a card!</p>
      </div>
      <ScoreBoard />
      <div className="cards">
        {cardsArray}
      </div>
    </div>
  );
}