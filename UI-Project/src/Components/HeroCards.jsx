import React from 'react'
import RightCard from './RightCard'

function HeroCards({ Cards }) {
    return (

        <div id='right' className='flex h-full w-2/3 p-5 overflow-x-auto gap-5'>

            {Cards.map((elem) => {

                return (

                    <RightCard
                        key={elem.id}
                        idx={elem.id}
                        img={elem.image}
                        title={elem.title}
                        intro={elem.intro}
                        tags={elem.tags} />
                )
            }
            )
            }


        </div>



    )
}

export default HeroCards



