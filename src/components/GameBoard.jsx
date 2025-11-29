import {Card} from './Card.jsx'
import {ScoreBoard} from './ScoreBoard.jsx'
import '../styles/GameBoard.css'
import { useEffect, useState, useMemo } from 'react';

export function GameBoard({images}) {

  let cardsArray = [];
 
  function shuffle(arr) {
    let currentIndex = arr.length;
    let randomIndex;

    while (currentIndex !== 0) {
      randomIndex = Math.floor(Math.random() * currentIndex);
      randomIndex--;
      [arr[currentIndex], arr[randomIndex]] = [arr[randomIndex], arr[currentIndex]];
    }

    return arr;
  }


  images.forEach(pair => {
    let newCard = <Card key={pair.name} pair={pair}/>;
    cardsArray.push(newCard);
  })
  console.table(images);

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