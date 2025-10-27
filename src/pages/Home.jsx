import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchDragonBall } from '../command/PostSlice';
import Pagination from '../components/Pagination';
import CharacterCard from '../components/CharacterCard';
import SectionTitle from '../components/SectionTitle';
import Preloader from '../components/Preloader';


const Home = () => {


    const dispatch = useDispatch();

    const [ currentPage, setCurrentPage ] = useState(1);

    const charactersData = useSelector((state=> state.DragonBallReducer.data));
    const status = useSelector((state)=> state.DragonBallReducer.status);
    const error = useSelector((state)=> state.DragonBallReducer.error);

    const characters = charactersData?.items || [];
    const totalPages = charactersData?.meta?.totalPages || 1;

    useEffect(()=> {
        dispatch(fetchDragonBall(currentPage, 12));
    }, [dispatch, currentPage]);

    if (status === 'loading') return <Preloader />;

    if (status === 'failed') return <div className="text-center py-10 text-red-500">error: {error}</div>;


    return (

        <>

            <section className='w-full flex items-center justify-center'>
                <div className='max-w-6xl w-full py-10 px-3 mt-20'>
                    
                    {/* Section Title */}
                    <SectionTitle />

                    {/* Characters Grid */}
                    <CharacterCard data={characters} />

                    {/* Pagination */}
                    <Pagination 
                        currentPage={currentPage} 
                        setCurrentPage={setCurrentPage} 
                        totalPages={totalPages}
                    />

                </div>
            </section>

        </>
    
    );

};

export default Home;