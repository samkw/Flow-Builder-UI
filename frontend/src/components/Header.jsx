import { useStore } from "../store/useStore";
import { ThemeToggle } from "./ThemeToggle";
import { SubmitButton } from "./SubmitButton";
import { Undo2, Redo2, Trash2, Layers } from "lucide-react";
import { showInfoToast } from "../utils/popup";

export const Header = () => {
  const nodes = useStore((s) => s.nodes);
  const edges = useStore((s) => s.edges);
  const past = useStore((s) => s.past);
  const future = useStore((s) => s.future);
  const undo = useStore((s) => s.undo);
  const redo = useStore((s) => s.redo);
  const clearCanvas = useStore((s) => s.clearCanvas);

  const handleClear = () => {
    if (nodes.length === 0 && edges.length === 0) return;
    clearCanvas();
    showInfoToast("Canvas cleared");
  };

  return (
    <header className="app-header glass-header">
      <div className="header-brand">
        <Layers className="brand-logo" size={26} />
        <div className="brand-text">
          <h1 className="brand-title">VectorShift</h1>
          <span className="brand-subtitle">Pipeline Flow Studio</span>
        </div>
      </div>

      <div className="header-stats">
        <span className="stat-pill">
          <strong>{nodes.length}</strong> Nodes
        </span>
        <span className="stat-pill">
          <strong>{edges.length}</strong> Edges
        </span>
      </div>

      <div className="header-actions">
        <button
          className="header-btn"
          onClick={() => {
            undo();
            showInfoToast("Undo action");
          }}
          disabled={past.length === 0}
          title="Undo action"
        >
          <Undo2 size={18} />
          <span>Undo</span>
        </button>

        <button
          className="header-btn"
          onClick={() => {
            redo();
            showInfoToast("Redo action");
          }}
          disabled={future.length === 0}
          title="Redo action"
        >
          <Redo2 size={18} />
          <span>Redo</span>
        </button>

        <button
          className="header-btn danger"
          onClick={handleClear}
          disabled={nodes.length === 0 && edges.length === 0}
          title="Clear canvas"
        >
          <Trash2 size={18} />
          <span>Clear</span>
        </button>

        <div className="header-divider" />

        <SubmitButton />
        <ThemeToggle />
      </div>
    </header>
  );
};
