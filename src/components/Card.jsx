import '../styles/Card.css'

export function Card({pair, onClick}) {

  function capitalize(str) {
    let firstLetter = str.slice(0,1).toUpperCase();
    return firstLetter + str.slice(1);
  }

  const handleEvent = (e) => {
    e.stopPropagation();
    e.preventDefault();
    onClick(e);
  }

  return (
    <div className="card" name={pair.name} onClick={handleEvent}>
      <div className="image">
        <img src={pair.url} alt={pair.name}/>
      </div>
      <div className="name">
        <h3>{capitalize(pair.name)}</h3>
      </div>
    </div>
  )
}