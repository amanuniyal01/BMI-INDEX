import { useState } from 'react';
import './App.css';
function App() {
  const handleform = (e) => {
     e.preventDefault(); 
    if (weight < 0 && height < 0) {
      setmessage("Please Enter a valid weight and height")
    }
    else {
      const heightInmeters = height / 100;
      const bmiValue = (weight / (heightInmeters * heightInmeters)).toFixed(2);
      setbmi(bmiValue)

      if (bmiValue < 18.5) setmessage("Underweight")
      else if (bmiValue >= 18.5 && bmiValue < 24.9) setmessage("Normal weight");
      else if (bmiValue >= 25 && bmiValue < 29.9) setmessage("Overweight");
      else setmessage("Obese");

    }



  }
  const [data, setdata] = useState();
  const [message, setmessage] = useState("");
  const [weight, setweight] = useState("");
  const [height, setheight] = useState("");
  const [bmi, setbmi] = useState(null)


  return (
    <div className="App">
     
      <div className='container'>

        <div classname="info">
          <form>
            <div className='form'>
              <label>Enter your weight(in lbs)</label>
              <input type="text" placeholder='weight(in lbs)' value={weight}
                onChange={(e) => {
                  setweight(e.target.value)
                }}


              ></input>
              <label>Enter your height(in cm)</label>
              <input type="text" placeholder='height(in cm)' value={height}
                onChange={(e) => {
                  setheight(e.target.value)
                }}
              >
              </input>
            </div>
            <button className='btn' onClick={handleform}>Show Bmi</button>
            <div className='result'>
              <p>Your Bmi : {bmi}</p>
              <p>{message}</p>
            </div>
          </form>


        </div>


      </div>


    </div>
  );
}

export default App;
