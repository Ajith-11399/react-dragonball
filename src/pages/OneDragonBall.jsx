import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useParams } from 'react-router-dom';
import { getOneDragonBall } from '../command/PostSlice';
import { CircleArrowLeft, CircleChevronRight } from 'lucide-react';
import Preloader from '../components/Preloader';


const OneDragonBall = () => {

    const { id } = useParams();

    const dispatch = useDispatch();

    const detail = useSelector((state)=> state.DragonBallReducer.detail);
    const status = useSelector((state)=> state.DragonBallReducer.status);
    const error = useSelector((state)=> state.DragonBallReducer.error);

    useEffect(()=> {
        dispatch(getOneDragonBall(id));
    }, [id]);

    const getWallColor = (race)=> {
        switch (race) {
            case "Saiyan":
              return "from-orange-600";
            case "Half Saiyan":
              return "from-amber-500";
            case "Frieza Race":
              return "from-violet-700";
            case "Android":
              return "from-cyan-600";
            case "Namekian":
              return "from-green-700";
            case "Human":
              return "from-pink-300";
            case "Majin":
              return "from-pink-500";
            case "God":
              return "from-purple-800";
            case "Angel":
              return "from-sky-500";
            case "Demon":
              return "from-red-800";
            case "Jiren Race":
              return "from-gray-700";
            case "Beast":
              return "from-lime-700";
            case "Core Person":
              return "from-rose-600";
            case "Unknown":
              return "from-yellow-400";
            default:
                return "from-yellow-400";
        };
    };

    const wallColor = getWallColor(detail.race);

    if (status === 'loading') return <Preloader />;

    if (status === 'failed') return <div className="text-center py-10 text-red-500">error: {error}</div>;

    return (
    
        <section className={`min-h-screen w-full flex flex-col items-center justify-center bg-linear-to-b ${wallColor} to-white p-6`}>
            
            {/* Details */}
            <div className="max-w-6xl w-full bg-white/80 backdrop-blur-md rounded-3xl shadow-xl p-8 mt-20 transition-all duration-300">

                <div className='relative flex flex-col md:flex-row gap-10'>

                    {/* Character Image */}
                    <div className="w-full md:w-1/2 mt-10 sticky">
                        <img src={detail.image} alt={detail.name} className="w-full h-[400px] object-contain rounded-xl drop-shadow-xl" />
                    </div>

                    {/* Character Info */}
                   <div className="flex flex-col items-start w-full md:w-1/2">
                        <div className='flex items-end justify-center mb-4'>
                            <h1 className="text-4xl font-bold text-gray-800">
                                {detail.name}
                            </h1>
                            <div className={`bg-linear-to-b ${wallColor} to-white rounded-full p-1`}></div>
                        </div>

                        <p className="text-lg text-gray-600 mb-1.5">
                            <span className="font-semibold">Gender:</span> {detail.gender || "Unknown"}
                        </p>

                        <p className="text-lg text-gray-600 mb-1.5">
                            <span className="font-semibold">Race:</span> {detail.race || "Unknown"}
                        </p>

                        {detail.originPlanet?.name && (
                            <p className="text-lg text-gray-600 mb-1.5">
                                <span className="font-semibold">Planet:</span> {detail.originPlanet?.name}
                            </p>
                        )}

                        {detail.originPlanet?.isDestroyed && (
                            <p className="text-lg text-gray-600 mb-1.5">
                                <span className="font-semibold">Planet Exists: </span> 
                                {detail.originPlanet?.isDestroyed === true ? 'No' : 'Yes'}
                            </p>
                        )}

                        {detail.ki && (
                            <p className="text-lg text-gray-600 mb-1.5">
                                <span className="font-semibold">Ki:</span> {detail.ki}
                            </p>
                        )}

                        {detail.maxKi && (
                            <p className="text-lg text-gray-600 mb-1.5">
                                <span className="font-semibold">Max Ki:</span> {detail.maxKi}
                            </p>
                        )}

                        {detail.affiliation && (
                            <p className="text-lg text-gray-600 mb-1.5">
                                <span className="font-semibold">Affiliation:</span>{" "}
                                {detail.affiliation}
                            </p>
                        )}

                        {detail.description && (
                           <p className="text-base text-gray-700 mt-4 leading-relaxed">
                               {detail.description}
                           </p>
                        )}                   

                   </div>

                </div>

            </div>

            {/* Planet */}
            <div className="max-w-6xl w-full bg-white/80 backdrop-blur-md rounded-3xl shadow-xl px-8 py-20 mt-10 transition-all duration-300">
            

                <div className='flex flex-col md:flex-row items-center justify-center gap-6'>

                    {/* Image */}
                    <div className="w-full md:w-1/2 flex justify-center">
                        <img src={detail.originPlanet?.image} className='w-full h-64 object-cover shadow-md rounded-lg' alt={detail.originPlanet?.name} />
                    </div>

                    {/* Description */}
                    <div className='w-full md:w-1/2'>
                        {detail.originPlanet?.description && (
                            <div>
                                <p className="text-4xl font-bold text-gray-800 mb-4">
                                    {detail.originPlanet?.name || "Unknown"} Planet
                                </p>
                                <p className="text-base text-gray-700 mt-4 leading-relaxed">
                                    {detail.originPlanet?.description}
                                </p>
                            </div>
                        )}    
                    </div>

                </div>

            
            </div>

            <div className="max-w-6xl w-full bg-white/80 backdrop-blur-md rounded-3xl shadow-xl p-3 mt-10 transition-all duration-300">
            
                <div className='flex flex-col items-center gap-10 mb-10'>

                    {
                        detail.transformations?.length > 0
                        ?   
                            <>
                                <p className="text-4xl font-bold text-center text-gray-800 mt-4">
                                    Transformations
                                </p>
                                <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 justify-center'>
                                    {
                                        detail.transformations?.map((mode)=> {
                                            const wallColor = getWallColor(mode.race);
                                            return (
                                            <div key={mode.id} className={`relative overflow-hidden rounded-xl shadow-xl bg-linear-to-b ${wallColor} to-white transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl group`}>
                                                <div className='flex items-center justify-center'>
                                                    <img src={mode.image} className='w-full h-80 p-5 object-scale-down' alt={mode.name} />
                                                </div>
                                                <div className='w-full absolute flex items-center justify-between bottom-0 left-0 bg-linear-to-t from-white via-white to-transparent p-4'>
                                                    <div>
                                                        <p className='text-2xl font-bold'>{mode.name}</p>
                                                        <p className='text-base'>Ki - Power: {mode.ki}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        )})
                                    }
                                </div>

                            </>
                        :   <></>
                    }
                    

                    {/* Back Button */}
                    <Link to="/" className={`mt-8 flex items-center gap-2 px-6 py-2 bg-linear-to-r ${wallColor} to-black text-white rounded-lg shadow-2xl hover:bg-orange-600 transition-all`}>
                        <CircleArrowLeft size={17} /> Go back
                    </Link>

                </div>
            
            </div>

        </section>
    
    );

};

export default OneDragonBall;