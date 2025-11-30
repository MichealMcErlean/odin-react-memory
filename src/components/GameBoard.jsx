import {Card} from './Card.jsx'
import {ScoreBoard} from './ScoreBoard.jsx'
import '../styles/GameBoard.css'
import { useState, useCallback } from 'react';
import {shuffle} from './utility.jsx'

export function GameBoard({images}) {
 
  const [score, setScore] = useState(0);
  const [hiScore, setHiScore] = useState(0);
  const [clicked, setClicked] = useState([]);

  const initialCardNames = images.map(img => img.name);
  const [cardNames, setCardNames] = useState(() => shuffle(initialCardNames));
  

  const handleClick = useCallback((e) => {

    let clickedName = e.target.closest('[name]').getAttribute('name');
    setClicked(prevClicked => {
      if (prevClicked.includes(clickedName)) {
        setScore(currentScore => {
          if (currentScore > hiScore) {
            setHiScore(currentScore)
          }
          setCardNames(currentNames => shuffle([...currentNames]));
          return 0;
        })
        return [];
      } else {
        setScore(score => score + 1);
        setCardNames(currentNames => shuffle([...currentNames]));
        return [...prevClicked, clickedName]
      }
    });
  }, [hiScore]);
  
  const renderedCards = cardNames.map(name => {
    const pairData = images.find(img => img.name === name);
    return (
      <Card 
        key={name}
        pair={pairData}
        onClick={handleClick}
      />
    );
  });
  
  


  return (
    <div className="gameboard">
      <div className="rules">
        <p>Click a picture, and they shuffle! See how many you can click in a row without repeating a card!</p>
      </div>
      <ScoreBoard 
        score={score}
        hiScore={hiScore}
      />
      <div className="cards">
        {renderedCards}
      </div>
    </div>
  );
}