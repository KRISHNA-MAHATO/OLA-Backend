import React from 'react';
import {Link, useNavigate} from 'react-router-dom';
import { useState } from 'react';
import axios from 'axios';
import {UserDataContext} from '../Context/UserContext';

const UserSignup = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [userdata, setUserData] = useState({});

    const navigate = useNavigate();

    const {user, setUser} = React.useContext(UserDataContext);

    const submithandler = async (e) => {
        e.preventDefault();
        const newUser = {
           fullname:{
                firstname: firstName,
                lastname: lastName
           },
            email: email,
            password: password
            
        };
        const response = await axios.post("http://localhost:4000/users/register", newUser);

        if(response.status === 201) {
            const data = response.data;
            setUser(data.user);
            navigate('/home');

        }
        
        setEmail('');
        setPassword('');
        setFirstName('');
        setLastName('');
        
    };
    
        // Here you would typically handle the signup logic, e.g., sending data to an API
    

    return ( 
        <div className='p-7'>
             <img className='w-16 mb-10' src="https://upload.wikimedia.org/wikipedia/en/0/0f/Ola_Cabs_logo.svg" alt="" />
            <form onSubmit={(e) => 
                submithandler(e)}
                 className='bg-white p-6 rounded shadow-md'>
                <h3 className='text-lg font-medium mb-2'>What's your name </h3>
              <div className='flex flex-col md:flex-row gap-4'>
                  <input
                    required type="text"
                      value={firstName}
                     onChange={(e) => setFirstName(e.target.value)}
                    className='bg-slate-200 mb-7 w-1/2 rounded px-4 py-2 border  text-lg placeholder:text-base'
                    placeholder='enter your first name' /> 
                   
                <input
                    required type="text"
                     value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    className='bg-slate-200 mb-7 w-1/2 rounded px-4 py-2 border  text-lg placeholder:text-base'
                    placeholder='enter your last name' />
                   
              </div>         
                <h3 className='text-lg font-medium mb-2'>What's your Email </h3>
                <input
                    required type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className='bg-slate-200 mb-7 rounded px-4 py-2 border w-full text-lg placeholder:text-base'
                    placeholder='example@gmail.com' />
       
                <h3 className='text-lg font-medium mb-2'>Enter Password</h3>
                <input
                    required type="password"
                     value={password}
                     onChange={(e) => setPassword(e.target.value)}
                    className='bg-slate-200 mb-7 rounded px-4 py-2 border w-full text-lg placeholder:text-base'
                    placeholder='Enter Password' />
                <button type='submit' className='bg-black text-white font-semibold py-2 px-4 rounded mt-4 w-full'>Create Account</button>
            </form>

            <div>
                <div>
                    <Link
                    type='submit' to='/captain-login' className='flex items-center justify-center bg-black text-white font-semibold py-2 px-4 rounded mt-4 w-full'
                    >Sign in as a Captain</Link>
                </div>
            </div>


            <div>
                <div>
                    <p className='text-sm mt-4'>Or login with</p>
                    <div className='flex justify-between mt-2'>
                        <button className='bg-blue-600 text-white font-semibold py-2 px-4 rounded w-full mr-2'>Facebook</button>
                        <button className='bg-red-600 text-white font-semibold py-2 px-4 rounded w-full ml-2'>Google</button>
                    </div>
                    <p className='text-sm mt-4'>By clicking Login, you agree to our <span className='text-blue-500'>Terms of Service</span> and <span className='text-blue-500'>Privacy Policy</span>.</p>
                    <p className='text-sm mt-2'>Don't have an account?  <Link to='/user-signup' className='text-blue-500'>Sign Up </Link> </p>
                </div>
            </div>
        </div>
     );
}
 
export default UserSignup;