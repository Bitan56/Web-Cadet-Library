import React from 'react'
import Header from '../components/Header'
import LibraryBody from '../components/LibraryBody'

function Library() {
  return (
    <div>
     
      <div className='mt-[100px]'>
        <LibraryBody />
      </div>
       <Header />
    </div>
  )
}

export default Library