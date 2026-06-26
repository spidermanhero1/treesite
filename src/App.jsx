import './App.css'
import First from './first.jsx'
import Second from './second.jsx'
import REGISTRATION from './components/registration/REGISTRATION.jsx'






function App() {

    function HOME() {
  return (
    <div>HOME</div>
  )
}

  function MEDIA() {
  return (
    <div>MEDIA</div>
  )
}

  function BLOGS() {
  return (
    <div>BLOGS</div>
  )
}

  function STEAM() {
  return (
    <div>STEAMPROFILE</div>
  )
}

  function GUIDE() {
  return (
    <div>GUIDE</div>
  )
}

  return (
    <>
      <h1>Едрекеиль+ИГГДРАСИЛЬ</h1>
      <REGISTRATION/>
      <HOME/>
      <MEDIA/>
      <BLOGS/>
      <STEAM/>
      <GUIDE/>
    </>
  )
}

export default App
