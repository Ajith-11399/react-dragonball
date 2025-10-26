import React from 'react';


const Pagination = ({ currentPage, totalPages, paginate }) => {

    const getVisiblePages = ()=> {
        
        let start = currentPage - 1;
        let end = currentPage + 1;

        if (start < 1) {
            start = 1;
            end = Math.min(3, totalPages);
        } else if (end > totalPages) {
            end = totalPages;
            start = Math.max(totalPages - 2, 1);
        };

        const pages = [];
        for (let i = start; i <= end; i++) {
            pages.push(i);
        };

        return pages;

    };

    const visiblePages = getVisiblePages();

    return (

        <div className='flex flex-wrap items-center justify-center gap-2 my-20'>
                        
            {/* First page */}
            <button 
                onClick={()=> paginate(1)}
                disabled={currentPage === 1}
                className='px-3 py-1 bg-gray-200 rounded hover:bg-gray-300 disabled:opacity-50'
            >
                First
            </button>

            {/* Prev page */}
            <button 
                disabled={currentPage === 1} 
                onClick={()=> paginate(currentPage - 1)}
                className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300 disabled:opacity-50"
            >
                Prev
            </button>
            
            {/* Pages */}
            {
                visiblePages.map((page)=> (
                    <button 
                        key={page} 
                        onClick={()=> paginate(page)} 
                        className={`px-3 py-1 rounded 
                            ${currentPage === page ? "bg-orange-500 text-white" : "bg-gray-200 hover:bg-gray-300"}
                        `}
                    >
                        {page}
                    </button>
                ))
            }

            {/* Next page */}
            <button 
                disabled={currentPage === totalPages} 
                onClick={()=> paginate(currentPage + 1)}
                className="px-3 py-1 bg-gray-200 rounded hover:bg-gray-300 disabled:opacity-50"
            >
                Next
            </button>
            
            {/* Last page */}
            <button 
                onClick={()=> paginate(totalPages)}
                disabled={currentPage === totalPages}
                className='px-3 py-1 bg-gray-200 rounded hover:bg-gray-300 disabled:opacity-50'
            >
                Last
            </button>

        </div>
    
    );

};

export default Pagination;