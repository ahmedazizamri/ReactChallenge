import "./App.css";
function App() {
  return (
    <div>
      <Avatar />
      <Intro />
      <SkillList />
    </div>
  );
}

export default App;
function Avatar() {
  const style = { marginTop: "10px", height: "250px", borderRadius: "10px" };
  return (
    <div>
      <img style={style} src="Avatar.jpg" alt="Avatar" />
    </div>
  );
}
function Intro() {
  return (
    <div>
      <p style={{ textAlign: "justify", marginLeft: 10, marginRight: 10 }}>
        Hi, I'm Ahmed Aziz. Web development is more than just a skill for
        me—it’s a passion that fuels my creativity and problem‑solving drive. I
        love transforming ideas into interactive, visually engaging experiences,
        blending design with functionality to craft applications that feel
        modern and intuitive. Every challenge, whether it’s debugging code or
        refining a user interface, is an opportunity to learn, adapt, and push
        boundaries.{" "}
      </p>
    </div>
  );
}
function SkillList() {
  return (
    <div className="Skill-List">
      <Skill SkillName="GitHub" BgColor="darkmagenta" />
      <Skill SkillName="Python" BgColor="yellowgreen" />
      <Skill SkillName="HTML" BgColor="orange" />
      <Skill SkillName="React" BgColor="aquamarine" />
      <Skill SkillName="CSS" BgColor="plum" />
      <Skill SkillName="JavaScript" BgColor="yellow" />
    </div>
  );
}

function Skill(props) {
  const style = {
    backgroundColor: props.BgColor,
    padding: "12px 20px",
    marginLeft: "15px",
    borderRadius: "10px",
  };
  return <h3 style={style}>{props.SkillName}</h3>;
}
