import { useState } from "react";
import { useNavigate } from "react-router-dom";

export function Apo(){
    const [joke,setjoke]=useState(false);
    const navigation = useNavigate();
    const haan = ()=>{
        setjoke(true);
    }
    const naa =()=>{
        if(joke){
            navigation("/next-page");
        }
    }
    const message = joke ?   "Nahi h naaa ghussa mitr :-( " : "Suhana tu naraz h kyaaaaaa ?";
    const buttonText = joke ? "No" : "Yes";
    const handle = joke ? naa : haan;
    return <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-red-200 via-pink-200 to-pink-300 p-4 text-center">
        <img src="/panda.png" className="w-60 h-60 md:w-80 md:h-80 object-cover mb-8"/>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-10 px-4">
            {message}
        </h1>
        <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-6">
            <button onClick={handle} className="bg-white text-pink-600 font-bold py-3 px-10 rounded-full shadow-lg transition-all duration-300 ease-in-out transform hover:scale-110 hover:bg-pink-50">
                {buttonText}
            </button>
            <button onClick={handle} className="bg-white text-pink-600 font-bold py-3 px-10 rounded-full shadow-lg transition-all duration-300 ease-in-out transform hover:scale-110 hover:bg-pink-50">
                {buttonText}
            </button>
        </div>
    </div>

}