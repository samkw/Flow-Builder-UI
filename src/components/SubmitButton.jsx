import { useState } from "react";
import { useStore } from "../store/useStore";
import { showPipelineStatus, showErrorToast } from "../utils/popup";
import { Play, Loader2 } from "lucide-react";

export const SubmitButton = () => {
  const nodes = useStore((s) => s.nodes);
  const edges = useStore((s) => s.edges);
  const [loading, setLoading] = useState(false);

  // Fallback client-side DAG check if backend endpoint is unavailable
  const checkIsDagClient = (nodes, edges) => {
    const adj = new Map();
    const inDegree = new Map();

    nodes.forEach((n) => {
      adj.set(n.id, []);
      inDegree.set(n.id, 0);
    });

    edges.forEach((e) => {
      if (adj.has(e.source) && inDegree.has(e.target)) {
        adj.get(e.source).push(e.target);
        inDegree.set(e.target, inDegree.get(e.target) + 1);
      }
    });

    const queue = [];
    inDegree.forEach((deg, id) => {
      if (deg === 0) queue.push(id);
    });

    let visited = 0;
    while (queue.length > 0) {
      const u = queue.shift();
      visited++;
      const neighbors = adj.get(u) || [];
      neighbors.forEach((v) => {
        inDegree.set(v, inDegree.get(v) - 1);
        if (inDegree.get(v) === 0) {
          queue.push(v);
        }
      });
    }

    return visited === nodes.length;
  };

  const handleSubmit = async () => {
    setLoading(true);

    try {
      const res = await fetch("http://localhost:8000/pipelines/parse", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nodes: nodes.map((n) => ({ id: n.id })),
          edges: edges.map((e) => ({ source: e.source, target: e.target })),
        }),
      });

      if (!res.ok) throw new Error("Backend parse failed");

      const data = await res.json();
      showPipelineStatus(data);
    } catch (err) {
      console.warn("Backend unavailable, using client analysis:", err.message);

      // Client-side analysis fallback so user gets analysis results even without backend running!
      const isDag = checkIsDagClient(nodes, edges);
      showPipelineStatus({
        num_nodes: nodes.length,
        num_edges: edges.length,
        is_dag: isDag,
      });

      if (nodes.length === 0) {
        showErrorToast("Pipeline is empty. Add nodes to analyze!");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      className="submit-btn"
      onClick={handleSubmit}
      disabled={loading}
      title="Analyze Pipeline Structure"
    >
      {loading ? (
        <Loader2 size={18} className="spin-icon" />
      ) : (
        <Play size={18} />
      )}
      <span>Analyze Pipeline</span>
    </button>
  );
};
