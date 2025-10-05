import Head from 'next/head';
import Layout from "@/components/Layout/Layout";
import Baskets from '@/components/Basket/Basket';
import Footer from "@/components/Footer/Footer";

const Basket = () => {
    return ( 
        <>
        <Head>
            <title>Книжный интернет магазин</title>
            <meta name="description" content="Спасибо за выбор. Популярный и самый выгодный книжный интернет магазин. Быстрая доставка. При каждой покупке подарок." />
            <meta name="author" content="Василий Сом" />
        </Head>
        <div className='wrapper'>
            <Layout />
            <Baskets />
            <Footer />
        </div>
        </>
     );
}
 
export default Basket;