import React from 'react'
import Header from '../Header'
import HeroSection1 from '../HeroSection1'
import MarketSection from '../MarketSection'

function Presentation(props) {
    return (
        <div className="bg-[#D9DEE5] min-h-screen py-8">

            <div className="max-w-6xl mx-auto">
                <Header />
                <HeroSection1 UserCards={props.UserCards} leftCard={props.leftCard1} />

            </div>
        </div>
    )
}

export default Presentation