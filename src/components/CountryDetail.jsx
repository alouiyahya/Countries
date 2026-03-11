import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';

function CountryDetail() {
  const { name } = useParams(); 
  const [country, setCountry] = useState(null);

  useEffect(() => {
    fetch(`https://restcountries.com/v3.1/name/${name}?fullText=true`)
      .then(res => res.json())
      .then(data => setCountry(data[0]))
      .catch(err => console.error(err));
  }, [name]);

  if (!country) return <h2>Kan-qlbo 'la m'lumat...</h2>;

  return (
    <div style={{ padding: '20px' }}>
      <Link to="/">⬅️ Rje' l-lista</Link>
      <hr />
      <div style={{ display: 'flex', gap: '40px' }}>
        <img src={country.flags.svg} alt="flag" width="300" />
        <div>
          <h1>{country.name.official}</h1>
          <p><strong>L-'asima:</strong> {country.capital?.[0]}</p>
          <p><strong>L-Mintaqa:</strong> {country.region}</p>
          <p><strong>Sokan:</strong> {country.population.toLocaleString()}</p>
          <p><strong>L-Lughat:</strong> {Object.values(country.languages || {}).join(', ')}</p>
          <p><strong>L-'Omla:</strong> {Object.values(country.currencies || {})[0]?.name}</p>
        </div>
      </div>
    </div>
  );
}

export default CountryDetail;