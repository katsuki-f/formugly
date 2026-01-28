import React from 'react'

import One from './components/One';
import Two from './components/Two';
import Three from './components/Three';
const App = () => {
  return (
    <div className='px-20'>
      
       <div className='mt-10'>
        <One/>
        <div className='flex justify-between mx-20 mt-6'>
          <Two/>
          <Three/>
        </div>
       </div>
    </div>
  )
}

export default App