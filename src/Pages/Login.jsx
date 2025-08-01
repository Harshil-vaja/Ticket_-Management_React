import React, { useState } from 'react';
import { useTicketContext } from '../context/TicketContext';
import '../Pages/pages-style.css';
import logo from '../Assets/ticket_icon.png'
import { FaGoogle } from "react-icons/fa";
import { FaFacebookF } from "react-icons/fa6";

const Login = () => {
  const [username, setUsername] = useState('');
  const { setUser } = useTicketContext();
  const[isChecked ,setChecked] = useState(false)

  //checkbox clickable function.
  const handleCheckboxChange = (e) => {
    setChecked(!isChecked)
  }

  //trim username and store local storage.
  const handleSubmit = (e) => {
    e.preventDefault();
    if (username.trim()) setUser(username);
  };

  return (
    <div className='full-background'>
      <div className='container'>
        <form onSubmit={handleSubmit}>
          <div className='icon-section'>
            <img src={logo}/>
          </div>
          <div className='login-form-section'>
            <h1>Login</h1>
            <div className='input-fields'>
              <input className='input-type' type='email' 
                placeholder='Email/Phone Number' 
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required />
            </div>
            <div className='input-fields'>  
              <input className='input-type' type='password' placeholder='Password'/>
            </div>
            <div className='row-options'>
              <label className='remember'>
                <input  type='checkbox' checked={isChecked} onChange={handleCheckboxChange} />
                  Remember Me
                </label>
                <a href='#' className='forgot'>Forgot Passord</a>
              </div>
              <div className='btn'>
                <button className='btn1' type="submit" >Login</button>
                <div className='btn-field'>
                  <button className='btn2' type='button' ><FaGoogle/> Goggle</button>
                  <button className='btn3' type='button' ><FaFacebookF/> Facebook</button>
                </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;

