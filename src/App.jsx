import React, { useEffect, useState } from 'react'
import Header from './components/Header'
import CountriesList from './components/CountriesList'

function App() {
  // lets create countries list in App so we can pass to children
  let [countries,setCountries]=useState([])

  let [filteredCountries,setfilteredCountries]=useState([])

  // lets fetch countries at the time of first rerendering only
  useEffect(()=>{
    async function fetchCountries(){
      let res=await fetch('https://restcountries.com/v3.1/all?fields=name,capital,currencies,flags')
      let data=await res.json()
      console.log(data)
      setCountries(data)
      setfilteredCountries(data)
    }
    fetchCountries()
  },[])
  return (
    <div>
      <div>
        <Header countries={countries} setfilteredCountries={setfilteredCountries} />
        <div>
          <CountriesList filteredCountries={filteredCountries} />
        </div>
      </div>
    </div>
  )
}

export default App