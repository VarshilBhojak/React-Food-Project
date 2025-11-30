import React from 'react';
import image1 from '../assets/image1.avif';
import { LuLeafyGreen } from "react-icons/lu";
import { GiChickenOven } from "react-icons/gi";
import { useDispatch } from 'react-redux';
import {AddItem} from '../redux/cartSlice'

function Card({name,image,id,price,type}) {

  let dispatch = useDispatch();

  return (
    <div className='w-[300px] h-[400px] bg-white p-4
        flex flex-col gap-3 rounded-lg shadow-lg  hover:border-2 border-green-300'>
        <div className='w-[100%] h-[60%] overflow-hidden rounded-lg'>
            <img src={image} alt="ImageFood" className='object-cover' />
        </div>

        <div className='text-2xl font-semibold'>
            {name}
        </div>

        <div className='flex justify-between items-center w-full'>
            <div className='text-lg font-bold text-green-500'>Rs {price}/-</div>
            <div className='flex items-center justify-center gap-2 text-lg font-semibold text-green-500'> {type == 'veg'? <LuLeafyGreen /> : <GiChickenOven />}
            <span>{type}</span>

            </div>
        </div>
 
        <button className='w-[100%] p-4 bg-green-500 rounded-md text-white
        transition-all delay-100 hover:bg-green-400' onClick={()=>dispatch(AddItem({id:id,name:name,image:image,price:price,qty:1}))}>Add to Cart</button>
        
    </div>
  )
}

export default Card;