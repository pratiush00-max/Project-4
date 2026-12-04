import "./styles.css";
import Card from "./components/Card";

export default function App() {
  return (
    <div className="App">
      <h1>My Cards</h1>

      <Card title="React JS" />
      <Card title="JavaScript" />
      <Card title="Web Development" />
    </div>
  );
}
