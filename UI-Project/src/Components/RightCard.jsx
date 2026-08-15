import React from 'react'

function RightCard(props) {
    return (
        <div className='h-full w-55 bg-amber-700 rounded-4xl relative overflow-hidden shrink-0'>


            {/* Image  */}

            <img className='h-full w-full object-cover rounded-4xl' src={props.img} alt=""
            />


            {/* Hero Section Text */}

            <div className='absolute top-0 left-0 h-full w-60 flex flex-col justify-between p-5'>

                <h1 className='h-10 w-10 bg-white rounded-full text-black flex items-center justify-center font-bold text-lg' >{props.idx}</h1>

                <h1 className='text-yellow-700 text-shadow-2xs text-shadow-black font-bold text-2xl'>{props.title}</h1>

                <p className='text-white  text-shadow-2xs text-shadow-black leading-normal'>{props.intro}</p>


                {/* Button Section */}

                <div className='flex gap-8'>
                    <button className='bg-blue-800 text-white p-2 rounded-full text-bold px-5 text-lg'>
                        {props.tags}
                    </button>
                    <button className='bg-blue-800 text-white p-2 rounded-full px-5'>
                        <i className="ri-arrow-right-line"></i>
                    </button>
                </div>
            </div>

        </div>)
}

export default RightCard