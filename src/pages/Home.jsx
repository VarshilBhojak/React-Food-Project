import React from 'react'
import Nav from '../components/Nav';
import Categories from '../components/Categories';
import Card from '../components/Card';
import {food_items} from '../food'
import { useContext } from 'react';
import { dataContext } from '../context/UserContext';
import { RxCross2 } from "react-icons/rx";
import Card2 from '../components/Card2';
import { useSelector } from 'react-redux';
import SummaryComponent from './SummaryComponent';


function Home() {
  let {cate,setCate,input,showCart,setShowCart} = useContext(dataContext)
 
  function filter(category) {
    if(category == 'All')
    {
      setCate(food_items);
    }
    else{
      let newList = food_items.filter(cat=> cat.food_category == category);
      setCate(newList);
    }
  }

  let item = useSelector(state=>state.cart);
  console.log("items were :",item);

  let subTotal = item.reduce((total,item)=>total + item.price,0) ;
  let deliveryFee = 20;
  let taxes = (subTotal)* 0.5/100;
  let grandTotal = subTotal + deliveryFee + taxes;

  console.log("so those subtotal is like :?",subTotal);

  return (
    <div className='bg-slate-200 w-full min-h-[100vh]'>
            <Nav />
            {!input ? 
  <>
    <div className='flex flex-wrap justify-center items-center gap-5 w-[100%]'>
      {Categories.map((item) => (
        <div 
          key={item.name}
          className='flex flex-col font-semibold gap-5 bg-white w-[140px] h-[150px] 
          rounded-lg items-start p-5 text-gray-600 shadow-md cursor-pointer duration-1000 transition-all
          hover:bg-green-200' 
          onClick={() => filter(item.name)}
        >
          {item.icon}
          {item.name}
        </div>
      ))}
    </div>

    <div className='flex flex-wrap justify-center items-center gap-5 cursor-pointer p-6 w-full'>
      {cate.map((item) => (
        <Card 
          key={item.id}
          className="p-4" 
          name={item.food_name} 
          price={item.price} 
          image={item.food_image} 
          id={item.id} 
          type={item.food_type} 
        />
      ))} 
    </div>
  </>
: 
  <div className='flex flex-wrap justify-center items-center gap-5 cursor-pointer p-6 w-full'>
    {cate.map((item) => (
      <Card 
        key={item.id}
        className="p-4" 
        name={item.food_name} 
        price={item.price} 
        image={item.food_image} 
        id={item.id} 
        type={item.food_type} 
      />
    ))}
  </div>
}

<div className={`w-full md:w-[40vw] h-full fixed top-0 right-0 bg-white shadow-xl transform transition-transform duration-300 ${showCart ? "translate-x-0" : "translate-x-full"}`}>
      <header className='flex justify-between items-center p-6'>
            <h3 className='text-green-400 text-[18px] font-semibold'>Order items</h3>
            <RxCross2 className='text-green-500 cursor-pointer w-[30px] h-[30px] hover:text-gray-500' onClick={()=>{
              setShowCart(false)
            }}/>
      </header>
       
            <div className='flex flex-col gap-5 mt-8'>
                      {item.length > 0 ? (
                item.map((k, index) => (
                  <Card2 key={index} name={k.name} price={k.price} image={k.image} id={k.id} qty={k.qty} />
                ))
              ) : (
                <></>  // or null
              )}

            </div>

                <SummaryComponent
                subTotal={subTotal}
                deliveryFee={deliveryFee}
                taxes={taxes}
                grandTotal={grandTotal}
                cartItems = {item}
              />

  </div>

      </div>
  )
}

export default Home;