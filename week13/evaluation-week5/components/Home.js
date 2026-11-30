import { useState, useEffect } from 'react';
import Country from './Country';
import styles from '../styles/Home.module.css';


function Home() {

  // Étape 1 : variable d'état countries et son setter
  const [countries, setCountries] = useState([]);

  // Étape 2 : récupération des pays, uniquement à l'initialisation
  useEffect(() => {
    fetch('https://countriesnow.space/api/v0.1/countries/flag/images')
      .then(response => response.json())
      .then(data => {
        setCountries(data.data);
      });
  }, []);

  // Étape 3 : transformation de countries en tableau de composants Country
  const countriesList = countries.map((country, i) => {
    return <Country key={i} name={country.name} flag={country.flag} iso3={country.iso3} />;
  });

  return (
    <div className={styles.globalContainer}>
      <h1 className={styles.title}>My World Tour</h1>
      {/* Étape 4 : compteur générique */}
      <span className={styles.counter}>Number of countries: {countries.length}</span>
      <div className={styles.countriesContainer}>
        {countriesList}
      </div>
    </div>
  );
}


export default Home;