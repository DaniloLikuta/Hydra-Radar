import "./Card.css"
import image from "./img/GraficoTeste.png"
export default  function Card(props){

    const streamlitAppUrl = "http://localhost:8501/plotting_demo"

    let cardContent;

     if (props.content === "image") {
    cardContent = <img src={image} alt="grafico-teste" width={400} />;
  } else if (props.content === "iframe") {
    cardContent = (
      <iframe
        src={streamlitAppUrl}
        height="900"
        width="100%"
        style={{ border: "none" }}
        title="Streamlit App"
      ></iframe>
    );
    }

    return(
    <div className="Card">
        Hi, iam Card!
        {cardContent}

    </div>
    

    );
}