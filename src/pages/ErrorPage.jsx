import React from 'react'
import PageNotFoundImg from '../assets/pageNotFound.png'

function ErrorPage() {
    return (
        <div>
            <div className='bg-[#2c3792] h-[100vh] w-full flex items-center justify-center'>
                <img src={PageNotFoundImg} className='w-full lg:w-[70%] md:w-[70%] px-[10px]' alt="Library logo" />
            </div>
        </div>
    )
}

export default ErrorPage