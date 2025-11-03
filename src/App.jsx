import React from 'react';
import Navbar from './Components/Navbar';
import Landing from './Components/Landing';

const App = () => {
  return (
    <div className='bg-amber-100 font-sarif min-h-screen'>
      <Navbar/>
      <Landing/>
    </div>
  );
};

export default App;