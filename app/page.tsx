import React from 'react'
import Header from '@/components/Header'
import Navbar from '@/components/Navbar'
import Banner from './../components/Banner';
import Collection from './../components/Collection';
import Footer from '@/components/Footer';
import Blog from './../components/Blog';
import Testimonial from '../components/Testimonial';
import Product from './../components/Product';
import Radiance from './../components/Radiance';



function page() {
  return (
    <>
    <Header/>
    <Navbar/>
    <Banner/>
    <Collection/>
    <Radiance/>
    <Product/>
    <Testimonial/>
    <Blog/>
    <Footer/>
    </>
  )
}

export default page