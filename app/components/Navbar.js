


import React from 'react'
import Image from 'next/image';
import Link from 'next/link';

const Navbar = () => {
  return (
    <nav className="bg-white shadow-md p-2 sticky top-0 z-50 ">
      <div className="container mx-auto flex justify-between items-center">
      
        <div className="text-xl  text-black">
          <div className="logo  flex items-center gap-2">
            <Image
              src="/gpticon.png"
              alt="Chat Logo"
              width={20}
              height={20}
              className="rounded-full"
            />
            <span>ChatGPT</span>
            <Image
              src="/da.png"
              alt="Chat Logo"
              width={20}
              height={20}
              className="rounded-full"
            />
          </div>
        </div>

        <div className="flex items-center space-x-6">
          <Link
            href="/"
            className="flex items-center gap-2 text-black hover:text-blue-600 transition-colors duration-300"
          >
            <Image
              src="/s.png"
              alt="share icon"
              width={20}
              height={20}
            />
            <span>Share</span>
          </Link>

          <Link
            href="/about"
            className="text-black font-bold hover:text-blue-600 transition-colors duration-300"
          >
            ...
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;


