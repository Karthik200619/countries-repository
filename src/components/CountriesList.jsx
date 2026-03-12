import React from 'react'
import CountriesCard from './CountriesCard'

function CountriesList({ filteredCountries }) {
    return (
        <div className='grid grid-cols-3 gap-4 p-3'>
            {
                filteredCountries.map((countryObj) => {
                    return (
                        <CountriesCard 
                            key={countryObj.name.common}
                            countryObj={countryObj} 
                        />
                    )
                })
            }
        </div>
    )
}

export default CountriesList