import React from 'react';
import logo from '../assets/dragon-ball-logo.webp';

const Preloader = () => {

    return (
    
        <div className='h-screen flex flex-col items-center justify-center  bg-linear-to-b from-orange-600 via-orange-900 to-black'>
            <div className='animate-pulse-scale'>
                <img src={logo} className='w-[200px] drop-shadow-[0_0_15px_rgba(255,165,0,0.7)]' alt='Dragon Ball Logo' />
            </div>
            <p className="text-orange-400 mt-6 font-semibold animate-pulse">Loading...</p>
        </div>

    );

};

export default Preloader;