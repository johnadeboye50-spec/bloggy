import { useState } from "react";
const Dashboard = () => {
  //const appMode = 'lightmode'; //a state should handle this 
  const [appMode, setAppMode] = useState('lightmode');
  function lightModeToggle() {
    setAppMode('lightmode')
  }
  function darkModeToggle() {
    setAppMode('darkmode')
  }
  // using conditional statement 

  if (appMode == "lightmode") {
    return (

      <div className="row bg-light py-5 text-pink">
        <h1>Dashboard</h1>
        <button className="btn btn-dark" onclick={darkModeToggle}>Dark Mode</button>

      </div>
    )
  } else {
    return (

      <div className="row bg-dark text-dark">
        <h1>Dashboard</h1>
        <button className="btn btn-light" onclick={lightModeToggle}>Light Mode</button>
      </div>

    )
  }


}

export default Dashboard 