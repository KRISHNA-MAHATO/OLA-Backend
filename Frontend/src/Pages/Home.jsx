import React from 'react';

const Home = () => {
    return (
        <div className='bg-cover bg-center bg-[url(https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTIycrQ_2GvvOATWWOJFSCB_oQAtYaf-BMng&s)] bg-red-400 pt-8 h-screen w-full flex justify-between flex-col'>
            <img className='w-16 ml-8' src="https://upload.wikimedia.org/wikipedia/en/0/0f/Ola_Cabs_logo.svg" alt="" />
            <div className='bg-white pb-7 py-4 px-4'>
                <h2 className='text-3xl font-bold'>Welcome to OLA</h2>
                <p className='mt-2 text-lg'>Your ride awaits you!</p>
            </div>
        </div>
    );
}
export default Home;