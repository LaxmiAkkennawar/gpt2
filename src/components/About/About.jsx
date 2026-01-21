import "./About.css";
import GradientText from "../../Ui/GradientText/GradientText";
const data = [
  {
    id: 101,
    title: "Chatbots",
    para: "We so opinion friends me message as delight. Whole front do of plate heard oh ought. ",
  },
  {
    id: 102,
    title: "Chatbots",
    para: "We so opinion friends me message as delight. Whole front do of plate heard oh ought. ",
  },
  {
    id: 103,
    title: "Chatbots",
    para: "We so opinion friends me message as delight. Whole front do of plate heard oh ought. ",
  },
];

const About = () => {
  return (
    <section className="about_section layout">
      <div className="about_section_container">
        <div className="blur_circle" />{" "}
        <div className="blur_circle" />
        <header>
          <span>
            <span className="gradient_line" />
            <h2>What is Gpt 3?</h2>
          </span>
          <p>
            We so opinion friends me message as delight.
            Whole front do of plate heard oh ought. His
            defective nor convinced residence own.
            Connection has put impossible own apartments
            boisterous. At jointure ladyship an insisted so
            humanity he. Friendly bachelor entrance to on
            by.
          </p>
        </header>
        <div className="about_section__2">
          <GradientText>
            <h2>
              The possibilities are beyond your imagination
            </h2>
          </GradientText>
          <a href="#">Explore The Library</a>
        </div>
        <div className="about_section_cards">
          {data.map((item) => (
            <div
              key={item.id}
              className="about_section__card">
              <span className="gradient_line" />
              <h3>{item.title}</h3>
              <p>{item.para}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;