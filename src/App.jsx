 import React from 'react'
 import Header from './components/Header'
import Banner from './components/Banner'
import Experts from './components/Experts'
import Newsletter from './components/Newsletter'
import Plans from './components/Plans'
import Footer from './components/Footer'
import { FaLongArrowAltRight } from "react-icons/fa";
 
 function App() {
   const plansData = [
    {
      title: "Basic",
      price: 19,
      features: "Unlimited access to all features, 24/7 support, and priority updates access to all features, 24/7 support, and priority updates.",
      icon: <FaLongArrowAltRight />
    },
    {
      title: "Standard",
      price: 49,
      features: "Unlimited access to all features, 24/7 support, and priority updates access to all features, 24/7 support, and priority updates.",
      icon: <FaLongArrowAltRight />
    },
    {
      title: "Premium",
      price: 99,
      features: "Unlimited access to all features, 24/7 support, and priority updates access to all features, 24/7 support, and priority updates.",
      icon: <FaLongArrowAltRight />
    }
  ];
   return (
     <>
      <Header />
      <Banner />
      <Experts />
      <Newsletter />

      <div className="py-[80px]">
      <div className="max-w-[1240px] mx-8 md:grid grid-cols-3 gap-8">
        {
        plansData.map((plan, index) => (
          <Plans 
            key={index}
            title={plan.title}
            price={plan.price}
            features={plan.features}
            icon={plan.icon}
          />
          ))}
        
      </div>
    </div>

          <Footer />

     </ >
   )
 }
 
 export default App