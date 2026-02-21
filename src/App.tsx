import { useState } from "react";
import "./styles/global.css";
import "./styles/app.css";
import { Button, Input, Card, Badge } from "./components";

function App() {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-theme", newTheme);
    setTheme(newTheme);
  };

  return (
    <div className="app">
      <h1 className="app-title">Professional Design System</h1>

      <Button onClick={toggleTheme}>Toggle Theme</Button>

      <Card>
        <h2>Buttons</h2>
        <div className="button-group">
          <Button>Primary</Button>
          <Button variant="outline">Outline</Button>
          <Button size="lg">Large</Button>
        </div>
      </Card>

      <Card>
        <h2>Input</h2>
        <div className="input-group">
          <Input placeholder="Type something..." />
          <Input placeholder="Error state" error />
        </div>
      </Card>
      <Card>
        <h2>Badge</h2>
        <div className="badge-group">
          <Badge label="Success" variant="success" />
          <Badge label="Warning" variant="warning" />
          <Badge label="Error" variant="error" />
        </div>
      </Card>
    </div>
  );
}

export default App;
