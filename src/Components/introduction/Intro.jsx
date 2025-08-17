import "./intro.css"
import me from "../../img/me.jpg"

const Intro = () => {
    return (
        <div className="i">
            <div className="i-left">
                <p classname="i-left-wrapper">
                    <h2 className="i-intro">Hello my name is </h2>
                    <h1 className="i-name ">PHANI KUMAR</h1>
                    <div className="i-title">
                        <div className="i-title-wrapper">
                            <div className="i-title-item">API DEVLOPER</div>
                            <div className="i-title-item">UI/UX DESIGNER</div>
                            <div className="i-title-item">CYBER ENTHUAIST</div>
                            <div className="i-title-item">ENTREPRENUER</div>
                        </div>
                    </div>
                    <p classname="i-description">I Dsig bhsbcejhbce
                    bwehjbewjbewj
                    ewfwekwe
                    bewjbwefkejwbuewbewjewuibfewjfewubfewfbe.</p>
                </p>
            </div>
            <div className="i-right">
            <div className="i-bg"></div>
                <img src={me} alt="" className="i-img"/>
            </div>
            
        </div>
    );
};

export default Intro
