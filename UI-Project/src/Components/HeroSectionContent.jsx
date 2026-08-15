import React from 'react'
import LeftHeroContent from './LeftHeroContent'
import HeroCards from './HeroCards'

function HeroSectionContent(props) {

    return (
        <div className='flex h-130 mt-10 gap-5 items-center '>


            {props.leftCard.map((elem) => {

                return (

                    <LeftHeroContent
                        key={elem.id}
                        idx={elem.id}
                        heading={elem.heading}
                        paragraph={elem.paragraph}
                    />
                )
            }
            )
            }



            <HeroCards Cards={props.Cards} />
        </div>
    )
}

export default HeroSectionContent