import React from 'react'
import './Sidebar.css'
import Category from './Category/Category';
import { MdOutlineShoppingCart } from "react-icons/md";
import Price from './Price/Price'
import Colors from './Colors/Colors'

const Sidebar = ({handleChange}) => {
  
  return (
    <>
    <section className="sidebar">
      <div className="logo-container flex items-center justify-center pt-8 ">
        <h1><MdOutlineShoppingCart size={30} /></h1>
        </div>  
        <Category handleChange={handleChange}/>
        <Price handleChange={handleChange}/>
        <Colors handleChange={handleChange}/>
    </section>
      
    </>
  )
}

export default Sidebar
