import React from 'react'
import HeroSection3 from '../HeroSection3'
import MarketSection from '../MarketSection'
function Result(props) {
    return (
        <div className="bg-[#D9DEE5] min-h-screen py-8">

            <div className="max-w-6xl mx-auto">
                <HeroSection3 resultCards={props.resultCards} leftCard={props.leftCard3} />


            </div>
        </div>)
}

export default Result