import "./roadMap.css"
import mongoImg from "../../assets/images/MongoDB.png";
import expressImg from "../../assets/images/Express.png";
import expressApiImg from "../../assets/images/express1.png";
import reactImg from "../../assets/images/React.png";
import nodeImg from "../../assets/images/Node.js.png";
import equalImg from "../../assets/images/equal.png";
import successImg from "../../assets/images/success.png";

const Road = () => {
  return (
    <div className="road-map" id="road-map">
      <h1>Your MERN Learning Roadmap</h1>

      <div className="road-map-icons">
        <div className="ro">
          <img className="mongo" src={mongoImg} alt="MongoDB" />
          <h2 className="i">MongoDB</h2>
          <p>Databases & CRUD</p>
        </div>

        <div className="ro">
          <img className="mongo" src={expressImg} alt="Express JS" />
          <h2 className="i">Express JS</h2>
          <p>Backend & APIs</p>
        </div>

        <div className="ro">
          <img className="mongo" src={expressApiImg} alt="Express APIs" />
          <h2 className="i">Express JS</h2>
          <p>Frontend & APIs</p>
        </div>

        <div className="ro">
          <img className="mongo" src={reactImg} alt="React JS" />
          <h2 className="i">React JS</h2>
          <p>Frontend & Hooks</p>
        </div>

        <div className="ro">
          <img className="mongo" src={nodeImg} alt="Node JS" />
          <h2 className="i">Node JS</h2>
          <p>Server development</p>
        </div>

        <div className="ro">
          <img
            src={equalImg}
            className="final"
            alt="Full Stack"
            style={{ marginBottom: "20px" }}
          />
          <h2 className="i">
            Final <br /> Full-Stack
          </h2>
        </div>

        <div className="ro">
          <img
            src={successImg}
            className="final"
            alt="Final Project"
            style={{ marginBottom: "20px" }}
          />
          <h2 className="i">
            Final Full-Stack <br /> Project
          </h2>
        </div>
      </div>

      <div className="roadmap-btns">
        <a href="#" className="fa">
          <i className="fa-solid fa-file-pdf"></i>
          Download Roadmap ( PDF )
        </a>
      </div>
    </div>
  );
};

export default Road;
