import "./About.css";



function About(props){
    return <div>
        <h1 className="about__header">{props.name}</h1>
        <h2 className="about__h2">{props.age}</h2>
    </div>
}

export default About;