import './App.css'
import { useDispatch, useSelector } from 'react-redux'
import { counterAction } from './store/slice';
import { useState } from 'react';

function App() {
  const state = useSelector(state => state.counter.count);
  const dispatch = useDispatch();

  const [inpVal, setInpVal] = useState("")
  const [data, setData] = useState([])

  // const handleInpKUp = (e) => {
  //   if(e.key == "Enter" && inpVal != "") {
  //     setData(prev => [...prev, inpVal]);
  //     setInpVal("");
  //   }
  // }

  // const handleClick = (e) => {
  //   if(inpVal == "") return
  //   setData(prev => [...prev, inpVal]);
  //   setInpVal("");
  // }

  const handleSubmit = (e) => {
    e.preventDefault();
    if(inpVal == "") return
    setData(prev => [...prev, inpVal]);
    setInpVal("");
  }

  return (
    <>
      <h1>Redux + React</h1>
      <h3>{state}</h3>
      <div className="card">
        <button onClick={() => dispatch(counterAction.increment())}>
          Increment
        </button>
        <button onClick={() => dispatch(counterAction.decrement())}>
          Decrement
        </button>
      </div>
      <div>
        <h3>Todo</h3>
        <form onSubmit={handleSubmit}>
          {/* <input type="text" value={inpVal} onKeyUp={handleInpKUp} onChange={(e) => setInpVal(e.target.value)} />
          <button type='submit' onClick={handleClick}>Submit</button> */}

          <input type="text" value={inpVal} onChange={(e) => setInpVal(e.target.value)} />
          <button type='submit'>Submit</button>
        </form>
      </div>
      <ul>
        {data?.map((dat, i) => {
          return(
            <li key={i}>{dat}</li>
          )
        })}
      </ul>
    </>
  )
}

export default App
