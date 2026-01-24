// import React, { use } from 'react';
import { Suspense } from "react";
import Baner from "../componet/Baner";
import Categori from "../componet/Categori";
import Card from "./Card";
import { useLoaderData } from "react-router";
import Loding from "../contexApi/Loding";



const Home = () => {
    const datas = useLoaderData();
    
    return (
        <div>
          <Baner></Baner>
          <Categori></Categori>
           <Suspense fallback={<Loding></Loding>}>
             <h1 className="text-3xl text-center items-center justify-center font-bold my-5">Hots Job for the Day</h1>
            <div className="grid gap-4 xl:grid-cols-4 lg:grid-cols-3 md:grid-cols-2 grid-cols-1 ">
            {
                datas.map(data=><Card data={data} key={data._id}></Card>)
            }
           </div>
           </Suspense>
        </div>
    );
};

export default Home;