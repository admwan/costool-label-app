import { Link } from "react-router-dom";

export default function Welcome() {
  return (
    <div style={{ padding: 40 }}>
      <h1>Welcome to Coslabel Tool</h1>
      <p>Create compliant cosmetic product labels step-by-step.</p>
      <Link to="/country">Start</Link>
    </div>
  );
}
