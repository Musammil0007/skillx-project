
import "./home.css"

const Home = () => {
  return (
    <>
     <div class="home" id="home">
        <h1>
          Master the
          <span>MERN</span> <br />stack with SkillX
        </h1>
        <p>
          Build modern, scalable web applications using MongoDB, Express, React,
          <br />
          and Node.js with real-world projects and hands-on learning.
        </p>
        <div class="get-btn">
          <a href="/study" class="get" onClick={()=>{
          }}>Get Started</a>
        </div>
      </div>
      </>
  )
}

export default Home