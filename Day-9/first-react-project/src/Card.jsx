import "./Card.css";
import images from "../images/portrait.avif";
import group from "../images/group.png";
import headphone from "../images/headphones-1.png";
import map from "../images/maps-and-flags.png";
import email  from "../images/email.png";

function Card(props){
    return (
        <div className="main">

         <div className="card">
        <img className="profile" src={images} alt="" />
        <p className="focus">{props.hobby}</p>
        <img className="headphone" src={headphone} alt="" />
        <h3 className="name">{props.name}</h3>
        <p className="bio">{props.bio}</p>
        <img className="icons-1" src={group} alt="" />
        <p className="details">{props.team}</p>
        <img className="icons-2" src={map} alt="" />
        <p className="details">{props.address}</p>
        <img className="icons-3" src={email} alt="" />
        <p className="details">{props.email}</p>
    </div>
    <div className="card">
        <img className="profile" src={images} alt="" />
        <p className="focus">{props.hobby}</p>
        <img className="headphone" src={headphone} alt="" />
        <h3 className="name">{props.name}</h3>
        <p className="bio">{props.bio}</p>
        <img className="icons-1" src={group} alt="" />
        <p className="details">{props.team}</p>
        <img className="icons-2" src={map} alt="" />
        <p className="details">{props.address}</p>
        <img className="icons-3" src={email} alt="" />
        <p className="details">{props.email}</p>
    </div>
    <div className="card">
        <img className="profile" src={images} alt="" />
        <p className="focus">{props.hobby}</p>
        <img className="headphone" src={headphone} alt="" />
        <h3 className="name">{props.name}</h3>
        <p className="bio">{props.bio}</p>
        <img className="icons-1" src={group} alt="" />
        <p className="details">{props.team}</p>
        <img className="icons-2" src={map} alt="" />
        <p className="details">{props.address}</p>
        <img className="icons-3" src={email} alt="" />
        <p className="details">{props.email}</p>
    </div>
    <div className="card">
        <img className="profile" src={images} alt="" />
        <p className="focus">{props.hobby}</p>
        <img className="headphone" src={headphone} alt="" />
        <h3 className="name">{props.name}</h3>
        <p className="bio">{props.bio}</p>
        <img className="icons-1" src={group} alt="" />
        <p className="details">{props.team}</p>
        <img className="icons-2" src={map} alt="" />
        <p className="details">{props.address}</p>
        <img className="icons-3" src={email} alt="" />
        <p className="details">{props.email}</p>
    </div>
    <div className="card">
        <img className="profile" src={images} alt="" />
        <p className="focus">{props.hobby}</p>
        <img className="headphone" src={headphone} alt="" />
        <h3 className="name">{props.name}</h3>
        <p className="bio">{props.bio}</p>
        <img className="icons-1" src={group} alt="" />
        <p className="details">{props.team}</p>
        <img className="icons-2" src={map} alt="" />
        <p className="details">{props.address}</p>
        <img className="icons-3" src={email} alt="" />
        <p className="details">{props.email}</p>
    </div >
        </div>
    )
    
}

export default Card;