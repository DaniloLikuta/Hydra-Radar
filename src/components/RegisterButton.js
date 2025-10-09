import { Link } from "react-router-dom";
import "./RegisterButton.css";

export default function MyButton() {
  return (
    <Link to="/register">
      <button className="RegisterButton">Criar conta</button>
    </Link>
  );
}
