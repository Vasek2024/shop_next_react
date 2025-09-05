
import Image from "next/image";
// import { RxPlus, RxMinus } from "react-icons/rx";


const Profile = () => {
    return ( 
        <div className="profile">
            <div className="profile__description">
                <h1 className="profile__description-title">PROFILE</h1>
                <div className="profile__description-block">
                    <img className="profile__description-img" src='/prof.jpg'></img>
                    <div className="profile__description-name">
                        <span className="profile__description-description">YOUR NAME</span>
                        <span className="profile__name">John Smith</span>
                        <span className="profile__description-email">YOUR EMAIL</span>
                        <span className="profile__email">example@mail.com</span>
                        <button className="profile__description-btn">EDIT PROFILE</button>
                    </div>
                </div>
            </div>

            <div className="profile__about">
                <h3 className="profile__about-title">ABOUT ME</h3>
                <p className="profile__about_description">Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed in ante consequat, 
ornare nisi et, ultrices libero. Nunc nibh dolor, maximus quis auctor nec, tempor 
quis ipsum. Proin mollis pellentesque nulla ac varius.</p>
            </div>
        </div>
     );
}
 
export default Profile;