




import Image from 'next/image';
import React from 'react';

const Search = () => {
  return (
    <div className="flex flex-col sticky items-center justify-end min-h-screen text-black">
      
      <div className="flex items-center sticky w-full max-w-2xl px-4 py-2 bg-white rounded-full shadow-lg border border-gray-200">
        
        
        <div className="flex items-center justify-center p-2 rounded-full">
          <Image
            src="/plus.png"
            alt="plus icon"
            width={20}
            height={20}
          />
        </div>

        
        <textarea
          rows="1"
          placeholder="Type your message..."
          className="mx-3 w-full flex-grow resize-none overflow-hidden bg-transparent outline-none"
          required
        ></textarea>
        
       
        <div className="flex items-center justify-center p-2 rounded-full">
          
          <Image
            src="/mic.png"
            alt="mic icon"
            width={20}
            height={20}
            className="mr-2"
          />
          <Image
            src="/upload.png"
            alt="upload icon"
            width={20}
            height={20}
          />
        </div>
        
      </div>
    </div>
  );
};

export default Search;
