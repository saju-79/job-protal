import React from 'react';
import { FaFacebook, FaInstagram, FaLinkedin, FaPhone, FaYoutube } from 'react-icons/fa';
import { FaLocationDot } from 'react-icons/fa6';
import { MdEmail } from 'react-icons/md';

const Footer = () => {
    return (
       <div className='  w-11/12 mx-auto my-10 py-8 '>
                <div className="flex justify-between">
                    <img className='w-5 h-10 md:w-10 md:h-15 lg:w-15 lg:h-20' src="/public/logo.png" alt="" />
                    <p></p>
                </div> 
              <div className=" flex     md:flex md:justify-between  lg:flex lg:justify-between gap-5  ">
                 {/* lnik section */}
            <div className=" text-start  lg:w-3/4 p-2 flex  flex-col gap-3   ">
                   <h1 className= 'text-xl md:text-2xl text-start lg:text-4xl font-bold  items-center text-[#0F0F0F]'> Espresso Emporium</h1>
                   <p  className='text-sm md:text-lg font-normal ter text-[#808080]  '>
                    Always ready to be your friend. Come & Contact with us to share your memorable moments, to share with your best companion.
                   </p>
                  <div className="flex gap-4 my-3">
                    <FaYoutube size={25} />
                    <FaLinkedin size={25} />
                    <FaInstagram size={25} />
                    <FaFacebook size={25} />

                  </div>
                  <h1 className='lg:text-4xl text-start font-bold text-[#0F0F0F] my-1 text-xl md:text-2xl   items-center '> Get in Touch</h1>
                  <div className="flex items-center gap-1 p-2 lg:text-2xl md:text-2xl  text-lg ">
                    <p className='text-[#09982F] font-medium '><FaPhone /></p>
                    <h1 className='text-[#808080] font-medium '>+8801307616837</h1>
                  </div>
                  <div className="flex items-center gap-1 p-2 lg:text-2xl md:text-2xl  text-lg ">
                    <p className='text-[#09982F] font-medium '><MdEmail /></p>
                    <h1 className='text- font-medium text-[#808080] '>saju98622@gmail.com</h1>
                  </div>
                  <div className="flex items-center p-2 gap-1 lg:text-2xl md:text-2xl  text-lg ">
                    <p className='text-[#09982F] font-medium '><FaLocationDot /></p>
                    <h1 className='text-[#808080] font-medium '> Kaderabad Housing ,Mohammadpur , Dhaka</h1>
                  </div>

                   
            </div>
            {/* from section  */}
            <div className="md:w-1/4 w-full flex flex-col p-2">
                   <h1 className= 'text-start lg:text-4xl font-bold text-[#0F0F0F]   items-center space-y-4 text-xl md:text-2xl '> Connect with Us</h1>

             {/* input fild */}

               <input placeholder='Name' className=' w-full lg:px-6 lg:py-4 lg:mt-4  md:px-3 md:mt-2 md:py-2 px-1 py-1 mt-1  bg-gray-100 ' type="text" />
               <input placeholder='Email' className=' w-full lg:px-6 lg:py-4 lg:mt-4  md:px-3 md:mt-2 md:py-2 px-1 py-1 mt-1  bg-gray-100' type="text" />
               <textarea  className="textarea lg:h-36 md:20 15 w-full lg:px-6 lg:py-4 lg:mt-4  md:px-3 md:mt-2 md:py-2 px-1 py-1 mt-1  bg-gray-100 " placeholder="Message"></textarea>
               <input  className=' w-full  px-4 py-1 mt-2  btn bg-[#09982F] text-gray-100 font-bold text-sm items-center justify-center text-center'  type="submit"  value="Send Message" />
            
            </div>
              </div>
               
        </div>
    );
};

export default Footer;