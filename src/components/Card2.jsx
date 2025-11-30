import React from 'react';
import image1 from '../assets/image1.avif'
import { RiDeleteBin6Line } from "react-icons/ri";
import { removeItem } from '../redux/cartSlice';
import {useDispatch, useSelector} from 'react-redux'

function Card2({name,id,price,qty,image}) {

  let dispatch = useDispatch();
  let item = useSelector(state=>state.cart);  
  console.log("removed items were :",item);

  return (
    <div className='w-full h-[140px] p-2 shadow-lg flex justify-between'>
        <div className='w-[60%] h-full flex gap-5 items-center'>
            <div className='w-[60%] h-full overflow-hidden'>
                <img src={image} alt="food-img" className='object-cover rounded-lg'/>
            </div>
            <div className='w-[40%] h-full flex flex-col items-center gap-7'>
                <div className='text-lg text-gray-600 font-semibold'>{name}</div>
                <div className='w-[100px] h-[50px] bg-slate-400 flex rounded-lg 
                overflow-hidden shadow-lg font-bold border-2 border-green-400'>
                  <button className='w-[30%] h-full bg-white flex justify-center
                  items-center text-green-500 hover:bg-gray-200'>-</button>
                  <span className='w-[40%] h-full bg-slate-200 flex justify-center 
                  items-center  text-green-500 text-xl'>{qty}</span>
                  <button className='w-[30%] h-full bg-white flex justify-center
                  items-center text-green-500  hover:bg-gray-200'>+</button>
                </div>
            </div>
        </div>

        <div className='font-semibold text-lg flex flex-col
        justify-start items-end gap-6'>
              <span className=' text-green-400 text-xl'>{price} /-</span>
              <RiDeleteBin6Line className='w-[30px] h-[30px] cursor-pointer text-red-600'
              onClick={()=>dispatch(removeItem(id))}/>
        </div>
       
    </div>
  )
}

export default Card2;