import Head from "next/head";
import React, { useState, useEffect } from "react";
import axios from "axios";


import Layout from "@/components/Layout/Layout";
import Main from "@/components/Main/Main";
import Footer from "@/components/Footer/Footer";

export default function HomePage() {

  const [bookData, setBookData]  = useState([])
  const [numberPages, setNumberPages]  = useState(6)

// Принимаем значение из формы поиска
  function newBoock (searchBoock) {
    !!(searchBoock) ?
    axios.get(`https://www.googleapis.com/books/v1/volumes?q=${searchBoock}&key=AIzaSyCzhD-f6_4E5zbyaWjgn0RhaWv1qTVqfOY&maxResults=${numberPages}`)
    .then(res=>setBookData(res.data.items))
    .catch(err=>console.log(err)) :
    // Если поле пустое то по умолчанию 'php'
    axios.get(`https://www.googleapis.com/books/v1/volumes?q=php&key=AIzaSyCzhD-f6_4E5zbyaWjgn0RhaWv1qTVqfOY&maxResults=${numberPages}`)
    .then(res=>setBookData(res.data.items))
    .catch(err=>console.log(err))
  }

  useEffect(() => {
    // Первоначальная загрузка по умолчанию 'react'
   newBoock('react')
  }, [])
  
  
  return (
    <>
    <Head>
      <title>Книжный интернет магазин</title>
      <meta name="description" content="Популярный и самый выгодный книжный интернет магазин. Быстрая доставка. При каждой покупке подарок." />
      <meta name="author" content="Василий Сом" />
    </Head>
    <div className='wrapper'>
        <Layout newBoock = {newBoock} />
        <Main book = {bookData}/>
        <Footer />
    </div>
    </>
  );
}
