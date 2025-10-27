import { CircleChevronRight, X } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { searchResults } from '../command/PostSlice';
import Preloader from './Preloader';

const SearchPosts = ({ isOpen, setIsOpen }) => {

    const dispatch = useDispatch();

    const [ query, setQuery ] = useState('');
    const [ foundCharacter, setFoundCharacter ] = useState([]);

    const character = useSelector((state)=> state.DragonBallReducer.result);
    const status = useSelector((state)=> state.DragonBallReducer.status);
    const error = useSelector((state)=> state.DragonBallReducer.error);

    useEffect(()=> {
        if (isOpen && !character?.items) {
            dispatch(searchResults(1, 58));
        }
    }, [dispatch, isOpen, character]);

    useEffect(()=> {
        if (!character?.items) return;
            
        if (query.trim().length === 0) {
            setFoundCharacter([]);
            return;
        };
            
        const filterData = character.items.filter((found)=> 
            found.name.toLowerCase().includes(query.toLowerCase().trim())
        );
        setFoundCharacter(filterData);
        
    }, [character, query]);
    
    const handleClose = ()=> {
        setQuery('');
        setIsOpen(false);
    };

    if (status === 'loading') return <Preloader />;

    if (status === 'failed') return <div className="text-center py-10 text-red-500">error: {error}</div>;
    
    return (
        
        <>

            {
                isOpen && (
                    <div className='fixed inset-0 bg-black/60 backdrop-blur-md flex justify-center z-50 animate-fadeIn'>
                        <div className='rounded-xl w-[90%] max-w-md p-6 relative'>

                            {/* Close button */}
                            <button onClick={()=> setIsOpen(false)} className='absolute top-3 right-3 text-white hover:text-red-500 transition'>
                                <X size={22} />
                            </button>

                            {/* Title */}
                            <h2 className='text-2xl font-bold text-white mb-4 text-center'>
                                Search Dragon Ball Characters!
                            </h2>

                            {/* Search input form */}
                            <form className='flex rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500'>
                                <input 
                                    type="text" 
                                    className='w-full px-3 py-1.5 text-white'
                                    name='query'
                                    placeholder='Enter character name!' 
                                    value={query}
                                    onChange={(e)=> setQuery(e.target.value)}
                                />
                            </form>

                            {/* Search results */}
                            <div className='mt-5 h-[80%] overflow-y-auto pr-2'>
                                {
                                    query.trim().length > 0
                                    ? (
                                        foundCharacter.length > 0 
                                        ?   (
                                                foundCharacter.map((char)=> (
                                                    <div key={char.id} className='flex items-center justify-between gap-2 bg-white px-3 py-1.5 rounded-xl mt-2 transition-all duration-300 hover:scale-[1.02]'>
                                                        <Link className='flex items-center gap-4'>
                                                            <div className='w-[50px]'>
                                                                <img src={char.image} className='h-14' alt={char.name} />
                                                            </div>
                                                            <div>
                                                                <p className='text-base mb-0 pb-0'>{char.name}</p>
                                                                {char.race}
                                                            </div>
                                                        </Link>
                                                        <Link to={`/dragon-ball/${char.id}`} onClick={handleClose}>
                                                            <CircleChevronRight size={25} className='text-black' />
                                                        </Link>
                                                    </div>
                                                ))
                                            )
                                        :   (
                                                <p className='text-white text-center mt-3'>No characters found!</p>
                                        )
                                    ) : (
                                        <p className='text-white text-center mt-3'>Enter keywords to search!</p>
                                    )
                                }
                            </div>

                        </div>
                    </div>
                )
            }

        </>

    );
};

export default SearchPosts;
