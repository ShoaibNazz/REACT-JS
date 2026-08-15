import React from 'react'
import Profile from '../assets/Profile.jpeg'
function Header() {
    return (
        <div className="flex items-center gap-6 mb-12">

            <img
                src={Profile}
                className="w-20 h-20 rounded-full object-cover"
            />

            <div>

                <h1 className="text-4xl font-bold">
                    PRESENTATION DESIGN
                </h1>

                <p className="text-gray-500 text-xl">
                    Digital Banking Platform
                </p>

            </div>

        </div>
    )
}

export default Header