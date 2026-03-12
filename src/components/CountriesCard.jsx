import React from 'react'

function CountriesCard({countryObj}) {
  return (
    <div>
        <img src={countryObj.flags.png} alt="" />
        <p>{countryObj.name.common}</p>
    </div>
  )
}

export default CountriesCard