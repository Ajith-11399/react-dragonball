import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/dragon-ball-logo.webp';
import { Search } from 'lucide-react';
import SearchPosts from './SearchPosts';


const Header = () => {

    const [ isOpen, setIsOpen ] = useState(false);

    return (

        <>
        
            <header className='w-full fixed flex justify-center p-4 z-50'>
            
                <div className='max-w-6xl w-full backdrop-blur-xl bg-white/60 px-6 rounded-xl shadow-xl flex items-center justify-between'>

                    <Link to='/'>
                        <img src={logo} className='w-[120px] p-2' alt="" />
                    </Link>

                    <div className='flex items-center gap-3'>
                        <p className='text-md font-bold'>Welcome to DBZ!</p>|
                        <button onClick={()=> setIsOpen(true)} className='flex items-center gap-1 cursor-pointer'>
                            <p className='text-md'>search...</p>
                            <Search className='text-md' />
                        </button>
                    </div>

                </div>

            </header>

            <SearchPosts isOpen={isOpen} setIsOpen={setIsOpen} />

        </>
        
    );

};

export default Header;