import {React,useContext, useEffect} from 'react';
import { MdFastfood } from "react-icons/md";
import { IoSearch } from "react-icons/io5";
import { FaShoppingCart } from "react-icons/fa";
import { dataContext } from '../context/UserContext';
import { food_items } from '../food';
import { useSelector } from 'react-redux';

function Nav() {
    let {input,setInput,cate,setCate,showCart,setShowCart} = useContext(dataContext);
     useEffect(()=>{
       let filteredFoodItems = food_items.filter((item)=>item.food_name.includes(input) || item.food_name.toLowerCase().includes(input.toLowerCase()));
       setCate(filteredFoodItems);
     },[input]);

     let item = useSelector(state=>state.cart.length);


  return (
    <div className='w-full h-[100px] flex justify-between
    items-center px-5 md:px-5'>
      <div className='w-[60px] h-[60px] bg-white
      flex justify-center items-center rounded-md shadow-xl'>
          <MdFastfood className='w-[30px] h-[30px] text-green-500'/>
      </div>

      <form action=""
      className='flex items-center px-5 gap-4 bg-white w-[45%] md:w-[70%] h-[60px] rounded-md shadow-md'>
         <IoSearch className='text-green-500 w-[20px] h-[20px]'/>
         <input type="text" className='w-[100%] outline-none text-[16px] md:text-[20px]'
          placeholder='Search Items..' onChange={(e)=>setInput(e.target.value)} value={input}/>
      </form>

      <div className='w-[60px] h-[60px] bg-white
      flex justify-center items-center rounded-md shadow-xl relative cursor-pointer'>
          <span className='absolute top-0 right-2 text-green-500 font-bold text-[17px]'>{item}</span>
          <FaShoppingCart  className='w-[30px] h-[30px] text-green-500' onClick={()=>{
            setShowCart(true);
          }}/>
      </div>

    </div>
  );
}

export default Nav;
