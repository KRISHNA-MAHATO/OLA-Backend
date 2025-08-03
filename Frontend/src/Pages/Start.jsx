import React from 'react';
import { Link } from 'react-router-dom';


const Start = () => {
    return (
        <div>
            <div className='bg-cover bg-center bg-[url(https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTIycrQ_2GvvOATWWOJFSCB_oQAtYaf-BMng&s)] bg-red-400  pt-8 h-screen w-full flex justify-between flex-col'>
                <img className='w-16 ml-8' src="https://upload.wikimedia.org/wikipedia/en/0/0f/Ola_Cabs_logo.svg" alt="" />

                <div className='bg-white pb-7 py-4 px-4'>
                    <h2  className='text-3xl font-bold'>Get Started With OLA</h2>
                     <Link to="/user-login"  className='flex items-center justify-center w-full bg-black text-white py-3 rounded mt-4'>Continue</Link>
                </div>
            </div>
        </div>

    );
}

export default Start;