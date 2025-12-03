import "./left-side-bar.css"
import Vector from "../../assets/Vector.svg"
import Home from "../../assets/Home.svg"
import Teams from "../../assets/Teams.svg"
import Events from "../../assets/Events.svg"
import Profile from "../../assets/Profile.svg"
import Quests from "../../assets/Quests.svg"
import bubble from "../../assets/tabler_bubble.svg"
import qmark from "../../assets/Qmark.svg"
import policies from "../../assets/policies.svg"
import { FaTiktok,FaFacebook,FaYoutube,FaInstagram,FaDiscord  } from "react-icons/fa";
import { MdEmail } from "react-icons/md";

export default function Left_sideBar() {


    return <section className="left-side-bar">
        <nav>
            <h1 className="full-logo"> <img src={Vector} alt="star-logo" style={{height:"clamp(0.8rem,2vw,1.8rem)"}} /> <span style={{color:"#F7D047",fontWeight:"bold"}}>Starly</span><span style={{color:"#A8A8A8"}}>by ITC</span></h1>
            <ul>
                <li><img src={Home}/> <a href="">Home</a></li>
                <li><img src={Teams}/> <a href="">Teams</a></li>
                <li><img src={Events}/> <a href="">Events</a></li>
                <li><img src={Profile}/> <a href="">Profile</a></li>
                <li><img src={Quests}/> <a href="">Quests</a></li>
            </ul>
        </nav>
        <section className="help-section">
            <ul>
                <li><img src={bubble} />Q&A</li>
                <li><img src={qmark} />Help Center</li>
                <li><img src={policies} />Policies</li>
            </ul>
        </section>
        <section className="about-section">
            <button>Log Out</button>
            <div className="itc-social-media">
                <a href=""><FaTiktok color="#707070"/></a>
                <a href=""><FaFacebook color="#707070"/> </a>
                <a href=""><FaYoutube color="#707070"/> </a>
                <a href=""><FaInstagram color="#707070"/> </a>
                <a href=""><FaDiscord color="#707070"/> </a>
            </div>
            <div className="itc-email"><MdEmail/><p>itc.blid@gmail.com</p></div>
            <footer>© 2025 Starly. All rights reserved.</footer>
        </section>
    </section>
}