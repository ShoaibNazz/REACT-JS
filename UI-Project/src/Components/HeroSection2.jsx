import React from 'react'
import Navbar from './Navbar'
import HeroSectionContent from './HeroSectionContent'

function HeroSection2(props) {
    return (
        <div className='h-165 bg-white rounded-2xl p-7  shadow'>
            <Navbar />
            <HeroSectionContent Cards={props.bankingCards} leftCard={props.leftCard} />




        </div>

    )
}

export default HeroSection2