import React from 'react'
import HeroSection2 from '../HeroSection2'
import MarketSection from '../MarketSection'
function Outcome(props) {
    return (
        <div className="bg-[#D9DEE5] min-h-screen py-8">

            <div className="max-w-6xl mx-auto">
                <HeroSection2 bankingCards={props.bankingCards} leftCard={props.leftCard2} />


            </div>
        </div>)
}

export default Outcome