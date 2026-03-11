import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

function Countries({ darkMode }) {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const countriesPerPage = 12;
  const [searchTerm, setSearchTerm] = useState("");
  const [region, setRegion] = useState("");

  useEffect(() => {
    fetch('https://restcountries.com/v3.1/independent?status=true')
      .then(res => res.json())
      .then(data => {
        const sortedData = data.sort((a, b) => 
          a.name.common.localeCompare(b.name.common)
        );
        setCountries(sortedData);
        setLoading(false);
      })
      .catch(err => {
        console.error("Error fetching:", err);
        setLoading(false);
      });
  }, []);

  const filteredCountries = countries.filter((country) => {
    const matchesSearch = country.name.common.toLowerCase().startsWith(searchTerm.toLowerCase());
    const matchesRegion = region === "" || country.region === region;
    return matchesSearch && matchesRegion;
  });

  const indexOfLastCountry = currentPage * countriesPerPage;
  const indexOfFirstCountry = indexOfLastCountry - countriesPerPage;
  const currentCountries = filteredCountries.slice(indexOfFirstCountry, indexOfLastCountry);

  const pageNumbers = [];
  for (let i = 1; i <= Math.ceil(filteredCountries.length / countriesPerPage); i++) {
    pageNumbers.push(i);
  }

  if (loading) return <h2 style={{ textAlign: 'center', marginTop: '50px' }}>Chargement...</h2>;

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        flexWrap: 'wrap', 
        gap: '20px',
        marginBottom: '40px' 
      }}>
        <input 
          type="text"
          placeholder="Qleb b-smiya d d-dawla..."
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setCurrentPage(1);
          }}
          style={{
            padding: '14px 25px',
            width: '100%',
            maxWidth: '450px',
            borderRadius: '10px',
            border: darkMode ? 'none' : '1px solid #ddd',
            backgroundColor: darkMode ? '#2b3945' : '#ffffff',
            color: darkMode ? '#ffffff' : '#111517',
            fontSize: '16px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
            outline: 'none'
          }}
        />

        <select 
          value={region}
          onChange={(e) => {
            setRegion(e.target.value);
            setCurrentPage(1);
          }}
          style={{
            padding: '14px 20px',
            borderRadius: '10px',
            border: darkMode ? 'none' : '1px solid #ddd',
            backgroundColor: darkMode ? '#2b3945' : '#ffffff',
            color: darkMode ? '#ffffff' : '#111517',
            fontSize: '16px',
            boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
            outline: 'none',
            cursor: 'pointer',
            minWidth: '200px'
          }}
        >
          <option value="">Filter b l-Mintaqa</option>
          <option value="Africa">Africa</option>
          <option value="Americas">Americas</option>
          <option value="Asia">Asia</option>
          <option value="Europe">Europe</option>
          <option value="Oceania">Oceania</option>
        </select>
      </div>

      // West l-return dyal Countries.jsx
<div style={{ padding: '40px 5%', width: '100%' }}>
  
  <div style={{ 
    display: 'grid', 
    gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', 
    gap: '40px', 
    width: '100%',
    justifyContent: 'center'
  }}>
    {currentCountries.map((country) => (
      <Link 
        to={`/country/${country.name.common}`} 
        key={country.cca3} 
        style={{ textDecoration: 'none', color: 'inherit' }}
      >
        <div style={{ 
          backgroundColor: darkMode ? '#2b3945' : '#ffffff',
          color: darkMode ? '#ffffff' : '#111517',
          borderRadius: '10px', 
          boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
          overflow: 'hidden', // Bach t-swira mat-khrejch 'la l-border
          height: '100%',
          display: 'flex',
          flexDirection: 'column'
        }}>
          <img 
            src={country.flags.png} 
            alt={country.name.common} 
            style={{ width: '100%', height: '160px', objectFit: 'cover' }} 
          />
          <div style={{ padding: '20px', textAlign: 'left' }}>
            <h3 style={{ marginBottom: '15px', fontSize: '18px' }}>{country.name.common}</h3>
            <p style={{ fontSize: '14px', marginBottom: '5px' }}><strong>Sokan:</strong> {country.population.toLocaleString()}</p>
            <p style={{ fontSize: '14px', marginBottom: '5px' }}><strong>Mintaqa:</strong> {country.region}</p>
            <p style={{ fontSize: '14px' }}><strong>L-'asima:</strong> {country.capital?.[0]}</p>
          </div>
        </div>
      </Link>
    ))}
  </div>
</div>

      <div style={{ 
        marginTop: '50px', 
        display: 'flex', 
        justifyContent: 'center', 
        flexWrap: 'wrap', 
        gap: '10px',
        paddingBottom: '40px'
      }}>
        {pageNumbers.map(number => (
          <button 
            key={number} 
            onClick={() => {
              setCurrentPage(number);
              window.scrollTo(0, 0);
            }}
            style={{
              padding: '10px 18px',
              cursor: 'pointer',
              borderRadius: '8px',
              border: 'none',
              backgroundColor: currentPage === number ? '#007bff' : (darkMode ? '#2b3945' : '#eee'),
              color: '#ffffff',
              fontWeight: 'bold'
            }}
          >
            {number}
          </button>
        ))}
      </div>
    </div>
  );
}

export default Countries;