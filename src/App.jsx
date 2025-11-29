import { useEffect, useState, useMemo } from 'react'
import { GameBoard } from './components/GameBoard'
import './App.css'

function App() {

  const names = useMemo(() => {
    return [
    'rapidash',
    'pikachu',
    'charmander',
    'bulbasaur',
    'squirtle',
    'mudkip',
    'turtwig',
    'chimchar',
    'snivy',
    'fennekin',
    'rowlet',
    'totodile'
  ];}, [])
  const [images, setImages] = useState([]);
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchImageUrls = async () => {
      try {
        const fetchPromises = names.map(name => fetch(
          'https://pokeapi.co/api/v2/pokemon/' + name + '/'
        ))
        const responses = await Promise.all(fetchPromises)

        // check for failed fetches
        for (const response of responses) {
          if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
          }
        }
        
        const data = await Promise.all(responses.map(response => response.json()));
        console.log(data);

        let newImages = []
        data.forEach((datum, index) => {
          let imageUrl = datum.sprites.front_default;
          newImages.push({
            name: names[index],
            url: imageUrl
          });
        });
        setImages(newImages);
        setIsLoading(false);
      } catch (error) {
        console.log('Error fetching data', error);
      }
    }
    fetchImageUrls();
  }, [names]);

  if (isLoading) {
    return <h1>Loading...</h1>;
  }

  return (
    <div className="frame">
      <header>
        <h1>Pokemon Memory Game</h1>
        <h2>An Odin Project exercise</h2>
      </header>
      <main>
        <GameBoard images={images} />
      </main>
      <footer>
        <p>Images sourced from <a href="pokeapi.co">PokeAPI</a>, names and images &copy; Nintendo. </p>
        <p>All other content &copy; Micheal McErlean 2025. </p>
      </footer>
    </div>
  )
}

export default App
