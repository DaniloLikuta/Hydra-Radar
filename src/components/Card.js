import "./Card.css"
import image from "./img/GraficoTeste.png"

export default  function Card(props){

    const streamlitAppUrl = "http://localhost:8501/plotting_demo"

    let cardContent;

     if (props.content === "image1") {
    cardContent = <img src={image} alt="grafico-teste" width={400} />;
    } else if (props.content === "image2") {
    cardContent = <img src='https://cdn.venngage.com/template/thumbnail/310/238f8b1b-dbaa-4056-8d30-a471b1bd7c40.webp' alt="grafico-teste" width={200} />;
    } else if (props.content=== "image3") {
      cardContent = <img src="https://charts.livegap.com/Gallery/images/Chart-10.png" alt="grafico-teste" width={150} />;
  } else if (props.content === "iframe") {
    cardContent = (
      <iframe
        src={streamlitAppUrl}
        height="auto"
        min-height="800vh"
        width="500vw"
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