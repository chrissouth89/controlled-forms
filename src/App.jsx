// import { useState } from 'react'
// import './App.css'

// function App() {
//   const [cityInput, setCityInput] = useState('')

//   const handleChange = (e) => {
//     setCityInput(e.target.value)
//   }

//   return (
//     <>
//       <label htmlFor='cityInput'>City: </label>
//       <input id='cityInput' name='cityInput' type='text' value={cityInput} onChange={handleChange}/>
//     </>
//   )
// }

// export default App

import { useState } from 'react';

const App = () => {
  // add placeholder text for the title
  // we'll use the form to update this state by the end of this lesson
  const [title, setTitle] = useState('The full name will appear here.');
  // const [firstName, setFirstName] = useState('')
  // const [lastName, setLastName] = useState('')
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    dateOfBirth: '',
    height: '',
    weight: '',
    gender: '',
  })

  // const handleFirstNameChange = (e) => {
  //   setFirstName(e.target.value)
  // }

  // const handleLastNameChange = (e) => {
  //   setLastName(e.target.value)
  // }
  
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value})
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    console.log('submit pushed refresh did not happen')
    setTitle(`Your name is: ${formData.firstName} ${formData.lastName}`)
    setFormData({ firstName: '', lastName: '', dateOfBirth: '', height: '', weight: '', gender: '' })
  }

  return (
    <>
      <h2>{title}</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="firstName">First Name: </label>
        <input id="firstName" name="firstName" value={formData.firstName} onChange={handleChange}/>
        <label htmlFor="lastName">Last Name: </label>
        <input id="lastName" name="lastName" value={formData.lastName} onChange={handleChange}/>
        <label htmlFor="dateOfBirth">Date of Birth: </label>
        <input id="dateOfBirth" name="dateOfBirth" value={formData.dateOfBirth} onChange={handleChange}/>
        <label htmlFor="height">Height: </label>
        <input id="height" name="height" value={formData.height} onChange={handleChange}/>
        <label htmlFor="weight">Weight: </label>
        <input id="weight" name="weight" value={formData.weight} onChange={handleChange}/>
        <label htmlFor="gender">Gender: </label>
        <input id="gender" name="gender" value={formData.gender} onChange={handleChange}/>
        <button type='submit'>Submit</button>
      </form>
    </>
  );
};

export default App;