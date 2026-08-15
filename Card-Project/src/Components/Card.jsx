import React from 'react'
import { Bookmark } from "lucide-react";


function Card(props) {
    return (

        // {/*Card  */}

        <div className="card">


            {/* Top Section */}

            <div className="top">
                <img src={props.logo} alt="" />
                <button>Save <Bookmark size={14} /> </button>
            </div>


            {/* center Section */}


            <div className="center">
                <h3>{props.company}<span>{props.datePosted}</span></h3>
                <h2>{props.post}</h2>
                <div className='tags'>
                    <h4>{props.tag1}</h4>
                    <h4>{props.tag1}</h4>
                </div>
            </div>

            {/* Bottom Section */}

            <div className="bottom">
                <div>

                    <h3>{props.pay}</h3>
                    <p>{props.location}</p>
                </div>
                <button>Apply Now</button>
            </div>


        </div>
    )
}

export default Card;