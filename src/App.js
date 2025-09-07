import './App.css';
import {useState} from 'react';

function App() {

  const [num,updateNum] = useState(0);
  const [num2,updateNum2] = useState(0);
  const [num3,updateNum3] = useState(0);
  const [greatestNum,updateGreatestNum] = useState(null);

  function setNum(e)
  {
    updateNum(Number(e.target.value));
  }

  function setNum2(e)
  {
    updateNum2(Number(e.target.value));
  }

  function setNum3(e)
  {
    updateNum3(Number(e.target.value));
  }

  function fetchGreatestNum(e)
  {
    e.preventDefault();
    if(num>=num2&&num>=num3)
    {
      updateGreatestNum(num);
    }
    else if(num2>=num&&num2>=num3)
    {
      updateGreatestNum(num2);
    }
    else{
      updateGreatestNum(num3);
    }
  }


  return (
    <div className='App'>
      <h3>Greatest of Three Numbers</h3>
      <form onSubmit={fetchGreatestNum}>
        <p><strong>Enter Number 1: </strong></p>
        <input type="number" value={num} onChange = {setNum} required />
        <p><strong>Enter Number 2: </strong></p>
        <input type="number" value={num2} onChange = {setNum2} required />
        <p><strong>Enter Number 3: </strong></p>
        <input type="number" value={num3} onChange = {setNum3} required />
        <br /><br />
        <button type="submit">Submit</button>
      </form>
      {
        greatestNum!==null?<p>The greatest of the given numbers is {greatestNum}</p>:<p></p>
      }
    </div>
  );
}

export default App;
