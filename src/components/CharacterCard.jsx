import React from 'react';
import { CircleChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';


const CharacterCard = ({ data }) => {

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

    return (
    
        <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 justify-center'>
            {
                data.map((char)=> {
                    const wallColor = getWallColor(char.race);
                    return (
                    <div key={char.id} className={`relative overflow-hidden rounded-xl shadow-xl bg-linear-to-b ${wallColor} to-white transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl group`}>
                        <div className='flex items-center justify-center'>
                            <img src={char.image} className='w-full h-80 p-5 object-scale-down' alt={char.name} />
                        </div>
                        <div className='w-full absolute flex items-center justify-between bottom-0 left-0 bg-linear-to-t from-white via-white to-transparent p-4'>
                            <div>
                                <h3 className='text-xl font-bold'>{char.name}</h3>
                                <p>{char.race}</p>
                            </div>
                            <Link to={`/dragon-ball/${char.id}`}>
                                <CircleChevronRight size={30} className='text-black' />
                            </Link>
                        </div>
                    </div>
                )})
            }
        </div>
        
    );

};

export default CharacterCard;