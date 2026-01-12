import React from 'react'
import { Link } from 'react-router-dom';

const title = "Register";
const socialTitle = "Login With Social Media";
const btnText = "Signup Now";

const Signup = () => {
    return (
        <div>
            <div className='login-section padding-tb section-bg'>
                <div className="container">
                    <div className="account-wrapper">
                        <h3 className="title">{title}</h3>
                        <form className='account-form'>
                            <div className="form-group">
                                <input type="text" name='name' id='name' placeholder='Full Name' required />
                            </div>

                            <div className="form-group">
                                <input type="email" name='email' id='email' placeholder='Email Address *' required />
                            </div>

                            <div className="form-group">
                                <input type="password" name='password' id='password' placeholder='Password *' required />
                            </div>

                            <div className="form-group">
                                <input type="password" name='confirmPassword' id='confirmPassword' placeholder='Confirm Password *' required />
                            </div>

                            <div className='form-group'>
                                <button type='submit' className='d-block lab-btn'>
                                    <span>{btnText}</span>
                                </button>
                            </div>

                        </form>

                        {/* ACCOUNT BOTTOM */}
                        <div className='account-bottom'>
                            <span className='d-block cate pt-10'>
                                Have An Account? <Link to="/login">LogIn</Link>
                            </span>

                            <span className="or">
                                <span>or</span>
                            </span>

                            {/* SOCIAL LOGIN */}
                            <h5 className="subtitle">{socialTitle}</h5>
                            <ul className='lab-ul social-icons justify-content-center'>
                                <li>
                                    <button className='github'><i className='icofont-github'></i></button>
                                </li>

                                <li>
                                    <a href="/" className='facebook'><i className="icofont-facebook"></i></a>
                                </li>

                                <li>
                                    <a href="/" className='twitter'><i className="icofont-twitter"></i></a>
                                </li>

                                <li>
                                    <a href="/" className='linkedin'><i className="icofont-linkedin"></i></a>
                                </li>

                                <li>
                                    <a href="/" className='instagram'><i className="icofont-instagram"></i></a>
                                </li>
                            </ul>

                        </div>
                    </div>
                </div>

            </div>
        </div>
    )
}

export default Signup