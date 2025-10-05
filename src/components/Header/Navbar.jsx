import React from 'react';

const Navbar = () => {

    const links = <>
        <li className='cursor-pointer font-medium'>Home</li>
        <li className='cursor-pointer font-medium'>listed Books</li>
        <li className='cursor-pointer font-medium'>Pages to Read</li>
    </>

    return (
        <div className="navbar">
            <div className="navbar-start">
                <div className="dropdown">
                <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                </div>
                <ul
                    tabIndex={0}
                    className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-44 p-4 shadow-xl gap-2">
                    {links}
                </ul>
                </div>
                <a className="text-xl md:text-[28px] font-bold">Book Vibe</a>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1 gap-5 text-lg">
                    {links}
                </ul>
            </div>
            <div className="navbar-end gap-2">
                <a className="btn bg-[#23BE0A] text-white rounded-lg">Sign In</a>
                <a className="btn bg-[#59C6D2] text-white rounded-lg">Sign Up</a>
            </div>
        </div>
    );
};

export default Navbar;