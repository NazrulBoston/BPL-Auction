
import { Suspense, useState } from 'react';
import './App.css'
import AvailablePlayers from './components/AvailablePlayers/AvailablePlayers'
import Navbar from './Navbar/Navbar'
import SelectedPlayers from './components/SelectedPlayers/SelectedPlayers';


const fetchPlayers = () => {
  return fetch("/playerName.json")
    .then(res => res.json());
}
const promisePlayer = fetchPlayers()

function App() {
  const [toggle, setToggle] = useState(false)
  const[availableBalance, setAvailableBalance]=useState(1000000)

  

  return (
    <>
      <div>
        <Navbar availableBalance={availableBalance} ></Navbar>
        <div className='flex justify-between items-center'>
          <p>Available Players</p>
          <div>
            <button onClick={()=> setToggle(true)} className={`btn border-r-0 rounded-l-xl ${toggle === true?"bg-[#E7FE29]": ""}`}>Available</button>
            <button onClick={()=> setToggle(false)} className={`btn border-l-0 rounded-r-xl ${toggle === false?"bg-[#E7FE29]": ""}`}>Selected <span>(0)</span></button>
          </div>
        </div>
        {
          toggle === true? <Suspense fallback={<span className="loading loading-spinner loading-xl"></span>
        }>
          <AvailablePlayers availableBalance={availableBalance} setAvailableBalance={setAvailableBalance} promisePlayer={promisePlayer}></AvailablePlayers>
        </Suspense>:  <SelectedPlayers></SelectedPlayers>
        }

        
       
      </div>
    </>
  )
}

export default App
