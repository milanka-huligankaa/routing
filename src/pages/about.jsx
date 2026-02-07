import Card from "../components/card";
function About() {
  return (
    <div>
      <h2>about us</h2>
      <Card
        title={"card1"}
        description={
          "I am a very simple card. I am good at containing small bits of information. I am convenient because I require little markup to use effectively."
        }
      />

      <Card
        title={"card2"}
        description={
          "I am a very simple card. I am good at containing small bits of information. I am convenient because I require little markup to use effectively."
        }
      />

      <Card
        title={"card3"}
        description={
          "I am a very simple card. I am good at containing small bits of information. I am convenient because I require little markup to use effectively."
        }
      />
    </div>
  );
}
export default About;
