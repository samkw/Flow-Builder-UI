import { Header } from "./components/Header";
import { DrawerToolbar } from "./components/DrawerToolbar";
import { PipelineUI } from "./components/PipelineUI";
import "./styles/index.css";

function App() {
  return (
    <div className="app-container">
      <Header />
      <div className="app-body">
        <DrawerToolbar />
        <PipelineUI />
      </div>
    </div>
  );
}

export default App;
