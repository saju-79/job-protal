
import React from 'react';
import { motion } from "framer-motion";

const Baner = () => {
    return (
        <section className="dark:bg-gray-100 dark:text-gray-800 ">
            <div className="container flex flex-col justify-center p-6 mx-auto sm:py-12 lg:py-24 lg:flex-row lg:justify-between">
                <div className="flex flex-col justify-center p-6 text-center rounded-sm lg:max-w-md xl:max-w-lg lg:text-left">
                    <motion.h1
                        initial={{ scale: 0 }} animate={{ scale: 1 }}
                        transition={{ duration: 1 }}
                        className=" text-xl md:text-3xl lg:text-5xl  font-bold leading-none sm:text-6xl">
                        Latest <motion.span
                            animate={{
                                color: [
                                    "#09982F",
                                    "#E0462B",
                                    "#E0982B",
                                    "#B9E02B",
                                    "#43E02B",
                                    "#E02BB0",
                                    '#808080',
                                    "#2B61E0",
                                ],
                            }}
                            transition={{
                                duration: 2,
                                repeat: Infinity,
                            }}
                        >
                            Jobs
                        </motion.span>  For You !
                    </motion.h1>
                    <p className="mt-6 mb-8 text-lg sm:mb-12">Dictum aliquam porta in condimentum ac integer
                        <br className="hidden md:inline lg:hidden" />turpis pulvinar, est scelerisque ligula sem
                    </p>
                    <div className="flex flex-col space-y-4 sm:items-center sm:justify-center sm:flex-row sm:space-y-0 sm:space-x-4 lg:justify-start">
                        <a rel="noopener noreferrer" className="px-8 py-3 text-lg font-semibold rounded dark:bg-violet-600 dark:text-gray-50">Suspendisse</a>
                        <a rel="noopener noreferrer" className="px-8 py-3 text-lg font-semibold border rounded dark:border-gray-800">Malesuada</a>
                    </div>
                </div>
                <div className="flex flex-col items-center justify-center p-6 mt-8 lg:mt-0 h-72 sm:h-80 lg:h-96 xl:h-112 2xl:h-128">

                    <motion.img
                        src="https://i.ibb.co.com/LdkH1nHr/pexels-fauxels-3184437.jpg" alt=""
                        animate={{ y: [150, 220, 150] }}
                        transition={{ duration: 6, repeat: Infinity }}
                        className="h-65 sm:h-70 lg:h-96 xl:h-112 2xl:h-128 border-s-8 border-b-8 border-[#09982F] rounded-t-4xl rounded-br-4xl  object-cover" />
                    <motion.img
                        src="https://i.ibb.co.com/j9pp7Kj9/pexels-fauxels-3184419.jpg" alt=""
                        animate={{ x: [150, 220, 150] }}
                        transition={{ duration: 10, delay: 2, repeat: Infinity }}
                        className="h-65 sm:h-70 lg:h-96 xl:h-112 2xl:h-128 border-s-8 border-b-8 border-[#09982F] rounded-t-4xl rounded-br-4xl  object-cover" />
                </div>
            </div>
        </section >
    );
};

export default Baner;