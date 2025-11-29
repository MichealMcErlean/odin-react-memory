import {Card} from './Card.jsx'
import {ScoreBoard} from './ScoreBoard.jsx'
import '../styles/GameBoard.css'
import { useEffect, useState, useMemo, useRef } from 'react';

export function GameBoard({images}) {

  // let cardsArray = [];
  // const [cards, setCards] = useState([]);
 
  function shuffle(arr) {
    let currentIndex = arr.length;
    let randomIndex;

    while (currentIndex !== 0) {
      randomIndex = Math.floor(Math.random() * currentIndex);
      currentIndex--;
      [arr[currentIndex], arr[randomIndex]] = [arr[randomIndex], arr[currentIndex]];
    }
    console.log(arr);
    return arr;
  }

  let cardsArray = []
  images.forEach(pair => {
    let newCard = <Card key={pair.name} pair={pair}/>;
    cardsArray.push(newCard);
  })
  // const masterCards = cardsArray;
  console.log(cardsArray);

  const [cards, setCards] = useState(() => shuffle(cardsArray));
  console.log(cards)



  // useEffect(() => {
  //   let tempCards = []
  //   images.forEach(pair => {
  //     let newCard = <Card key = {pair.name} pair={pair}/>
  //     tempCards.push(newCard)
  //   })
  //   tempCards = shuffle(tempCards);
  //   setCards(tempCards);
  // }, [])


  // images.forEach(pair => {
  //   let newCard = <Card key={pair.name} pair={pair}/>;
  //   cardsArray.push(newCard);
  // })
  // console.table(images);

  return (
    <div className="gameboard">
      <div className="rules">
        <p>Click a picture, and they shuffle! See how many you can click in a row without repeating a card!</p>
      </div>
      <ScoreBoard />
      <div className="cards">
        {cards}
      </div>
    </div>
  );
}