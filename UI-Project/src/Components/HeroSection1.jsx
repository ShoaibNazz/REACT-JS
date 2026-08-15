import React from 'react'
import Navbar from './Navbar'
import HeroSectionContent from './HeroSectionContent'

function HeroSection1(props) {
    // console.log(props.leftCard1)

    return (
        <div className='h-165 bg-white rounded-2xl p-7  shadow'>

            <Navbar />
            <HeroSectionContent Cards={props.UserCards} leftCard={props.leftCard} />

        </div>

    )
}

export default HeroSection1