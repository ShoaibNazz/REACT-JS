import React from 'react'
import 'remixicon/fonts/remixicon.css'

function LeftHeroContent(props) {
    return (

        // Hero Text

        <div className='h-full w-1/3  flex flex-col justify-between'>

            <div className=' py-8 px-5 '>

                <h3 className='text-4xl font-bold mb-10 font-serif '>{props.heading}</h3>
                <p className='text-20'>{props.paragraph}</p>

            </div>

            {/* Icon */}

            <div className=' text-7xl'>
                <i className="ri-arrow-right-up-line"></i>

            </div>
        </div>
    )
}

export default LeftHeroContent