import profileImg from '../assets/profile.jpg';
const Home = () => {
    return (
        <section id="home" className="hero">
            <div className="hero-content">
                {/* text section */}
                <div className="hero-text">
                    <h1>
                        Hey, I'm <span>Shreya</span>!
                    </h1>
                    <p>Frontend developer | React Learner</p>
                    <a 
                    href="https://github.com/shindeshreya06"
                    target="_blank"
                    rel="noopener noreferrer" 
                    className="cta-btn"
                    >
                    View My Work on Github
                    </a>   
                </div>

                {/* image section */}
                <div className="hero-image">
                    <img src={profileImg} alt="Shreya Shinde" />
                </div>
            </div>
        </section>
    );
};

export default Home;