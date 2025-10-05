import "@/styles/globals.css";
import type { AppProps } from "next/app";

// Подключение шрифтов ко всему проекту
import { Montserrat  } from 'next/font/google'
const font = Montserrat({
  weight: ["400"],
  subsets: ["latin", "cyrillic"],
})


// import { Provider } from 'react-redux';
// import { configureStore } from '@reduxjs/toolkit';
// import { filterSlice } from './store/filters';

// import emailReducer from '../components/Layout/Layout'
// import postsReducer from './postsReducer'

// const store = configureStore({
//   reducer: {
//     emailReducer,
//   }
// })



export default function App({ Component, pageProps }: AppProps) {
  return <main className={font .className}>
          <Component {...pageProps} />
        </main>
}

export async function getStaticProps() {
  const res = await fetch('https://www.googleapis.com/books/v1/volumes?q=react&key=AIzaSyCzhD-f6_4E5zbyaWjgn0RhaWv1qTVqfOY&maxResults=6');

  const receivedData = await res.json();
  return {
      props: {
          data: receivedData,
      }
      
      
  }
}