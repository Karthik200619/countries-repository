import React from 'react'
import { useForm } from 'react-hook-form'

function Header({ countries, setfilteredCountries }) {

  const { register, handleSubmit } = useForm()

  const handleChange = (data) => {

    const filteredCountries = countries.filter((countryObj) => {
      return countryObj.name.common
        .toLowerCase()
        .includes(data.countryName.toLowerCase())
    })

    console.log(filteredCountries)
    setfilteredCountries(filteredCountries)

  }

  return (
    <div>
      <nav className='flex bg-gray-500 p-2.5 justify-around'>
        <p className='text-white text-4xl'>🌍 Project — Country Explorer</p>

        <form onSubmit={handleSubmit(handleChange)}>
          <input
            type="text"
            {...register('countryName')}
            className='border-b-indigo-600 bg-white'
          />
          <button>Search</button>
        </form>

      </nav>
    </div>
  )
}

export default Header