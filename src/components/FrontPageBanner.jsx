import React from 'react'
import FrontPageBannerImg from '../assets/FrontPageBanner.png'

function FrontPageBanner() {
  return (
    <div id='home'>
        <div className='bg-[#203c56] h-[100vh] w-full flex items-center justify-center'>
            <img src={FrontPageBannerImg} className='w-full lg:w-[30%] md:w-[40%] px-[10px]' alt="Library logo" />
        </div>
    </div>
  )
}

export default FrontPageBanner