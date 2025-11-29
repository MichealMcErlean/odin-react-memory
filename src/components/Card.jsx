import '../styles/Card.css'

export function Card({pair}) {

  function capitalize(str) {
    let firstLetter = str.slice(0,1).toUpperCase();
    return firstLetter + str.slice(1);
  }

  return (
    <div className="card">
      <div className="image">
        <img src={pair.url} alt={pair.name} />
      </div>
      <div className="name">
        <h3>{capitalize(pair.name)}</h3>
      </div>
    </div>
  )
}