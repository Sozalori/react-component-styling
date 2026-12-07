import "./App.css";
import Alert from "./components/Alert";

function App() {
  return (
    <div className="alert-container">
      {/* Render ตัว Alert 4 แบบ */}
      <Alert
        alertStyle="alert alert-error"
        alertIcon="😞"
        alertText="This is error alert box"
      />
      <Alert
        alertStyle="alert alert-warning"
        alertIcon="⚠️"
        alertText="This is a warning alert box"
      />
      <Alert
        alertStyle="alert alert-info"
        alertIcon="❗"
        alertText="This is an info alert box"
      />
      <Alert
        alertStyle="alert alert-success"
        alertIcon="✅"
        alertText="This is a success alert box"
      />
    </div>
  );
}

export default App;