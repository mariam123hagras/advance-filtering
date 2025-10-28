import React, { useState } from 'react'
import Nav from './Navigation/Nav'
import Products from './Products/Products'
import Recomended from './Recomended/Recomended'
import Sidebar from './Sidebar/Sidebar'
//db
import products from './db/data'
import Card from './components/Card'
import './index.css'

const App = () => {
  const[selectedCategory,setSelectedCategory]=useState(null)
  const [query,setQuery]=useState('')

  //input filter
  
  const handleInputChange=e=>{
    setQuery(e.target.value)
  }
  const filteredItems=products.filter(product=>product.title.toLocaleLowerCase().indexOf(query.toLocaleLowerCase())!==-1)

  //radio filter
  const handleChange=e=>{
    setSelectedCategory(e.target.value)
  }

  //Button  Filters
  const handleClick=e=>{
    setSelectedCategory(e.target.value)

  }

  function filteredData(products,selected,query){
 let filteredProducts=products
 //filtering input items
 if(query){
  filteredProducts=filteredItems
 }

 //Slected Filter
 if(selected){
  filteredProducts=filteredProducts.filter(({category,color,company,title,newPrice})=>category===selected||color===selected||company===selected||newPrice===selected)
 }

 return filteredProducts.map(({img,title,star,reviews,newPrice,prevPrice})=>(<Card key={Math.random()} img={img} title={title} star={star} reviews={reviews} newPrice={newPrice}  prevPrice={prevPrice} />))

  }

   const result=filteredData(products,selectedCategory,query)

  return (
    <>
<Sidebar handleChange={handleChange} />
<Nav query={query} handleInputChange={handleInputChange} />
<Recomended handleClick={handleClick}/>
<Products result={result}/>

    </>
  )
}

export default App
