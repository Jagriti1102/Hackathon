import React from 'react'
import Link from 'next/link';
const Footer = () => {
  return (
  
    <footer className="bg-white  text-black sticky bottom-0 p-2 mt-6 text-sm">
      <div className="container mx-auto relative flex justify-between items-center">
        {/* Copyright Section */}

        <p className="absolute left-1/2 transform -translate-x-1/2">&copy;  ChatGPT can make mistackes. Check important info. See Cookie preference</p>

       
      </div>
    </footer>
  
  )
}

export default Footer
