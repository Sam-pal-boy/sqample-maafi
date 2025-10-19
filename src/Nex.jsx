import React from 'react';
import { Link ,useNavigate } from 'react-router-dom';
export function Nex(){
  const navigation = useNavigate();
    return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-4">
      <h1 className="text-5xl font-bold text-pink-500 mb-4">
        chal ese bhi pata tha tu ghussa nahi h , pr bachi tu yrr innu se shareer me inna saara tension lekr chalti hy
      </h1>
      <p className="text-xl text-gray-700 mb-8">
        <button onClick={()=>{
          navigation("/bhayanak")
        }} className="bg-white text-pink-600 font-bold py-3 px-10 rounded-full shadow-lg transition-all duration-300 ease-in-out transform hover:scale-110 hover:bg-pink-50">Press me</button>
      </p>
      
    </div>
    )
}