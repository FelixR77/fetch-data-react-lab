import { useState, useEffect } from 'react';
import StarshipCard from './components/starshipcard';

const App = () => {
  const [starships, setStarships] = useState([]);
  const [search, setSearch] = useState('');


  useEffect(() => {
    const getData = async () => {
      const response = await fetch('https://swapi.dev/api/starships');
      const JSONdata = await response.json();

      setStarships(JSONdata.results); // ✅ array
    };

    getData();
  }, []);

  console.log(starships); // you'll see [] first, then the array

  const filteredStarships = starships.filter(ship =>
  ship.name.toLowerCase().includes(search.toLowerCase())
);

  return (
    <>
      <h1>Starships!</h1>
      <input 
        type="text" 
        placeholder="Search starships..."
        value={search}
        onChange={(event) => setSearch(event.target.value)}
    />

<button>Search</button>
      <StarshipCard starships={filteredStarships} />
    </>
  );
};

export default App