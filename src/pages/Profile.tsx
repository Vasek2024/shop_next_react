import Head from 'next/head';
import Layout from "@/components/Layout/Layout";
import Profi from '@/components/Profile/Profile'
import Footer from "@/components/Footer/Footer";


const Profile = () => {
    return ( 
        <>
        <Head>
            <title>Книжный интернет магазин</title>
            <meta name="description" content="Спасибо за успешную регистрацию. Популярный и самый выгодный книжный интернет магазин. Быстрая доставка. При каждой покупке подарок." />
            <meta name="author" content="Василий Сом" />
        </Head>
        <div className='wrapper'>
            <Layout />
            <Profi />
            <Footer />
        </div>
        </>
     );
}
 
export default Profile;