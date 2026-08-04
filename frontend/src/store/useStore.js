import { create } from "zustand";
import {
  addEdge,
  applyNodeChanges,
  applyEdgeChanges,
  MarkerType,
} from "reactflow";

const MAX_HISTORY = 30;

export const useStore = create((set, get) => ({
  nodes: [],
  edges: [],
  nodeIDs: {},

  // History stack for Undo/Redo
  past: [],
  future: [],

  // Save state to past history stack
  recordHistory: () => {
    const { nodes, edges, past } = get();
    const currentSnapshot = {
      nodes: JSON.parse(JSON.stringify(nodes)),
      edges: JSON.parse(JSON.stringify(edges)),
    };

    const updatedPast = [...past, currentSnapshot].slice(-MAX_HISTORY);
    set({ past: updatedPast, future: [] });
  },

  getNodeID: (type) => {
    const newIDs = { ...get().nodeIDs };
    if (newIDs[type] === undefined) {
      newIDs[type] = 0;
    }
    newIDs[type] += 1;
    set({ nodeIDs: newIDs });
    return `${type}-${newIDs[type]}`;
  },

  addNode: (node) => {
    get().recordHistory();
    set({
      nodes: [...get().nodes, node],
    });
  },

  onNodesChange: (changes) => {
    const currentNodes = get().nodes;
    const nextNodes = applyNodeChanges(changes, currentNodes);

    // Save history on node removal or drag end
    const shouldRecord = changes.some(
      (c) => c.type === "remove" || (c.type === "position" && !c.dragging)
    );

    if (shouldRecord) {
      get().recordHistory();
    }

    set({ nodes: nextNodes });
  },

  onEdgesChange: (changes) => {
    const currentEdges = get().edges;
    const nextEdges = applyEdgeChanges(changes, currentEdges);

    const shouldRecord = changes.some((c) => c.type === "remove");
    if (shouldRecord) {
      get().recordHistory();
    }

    set({ edges: nextEdges });
  },

  onConnect: (connection) => {
    get().recordHistory();
    set({
      edges: addEdge(
        {
          ...connection,
          type: "smoothstep",
          animated: true,
          markerEnd: { type: MarkerType.Arrow, height: 20, width: 20 },
        },
        get().edges
      ),
    });
  },

  updateNodeField: (nodeId, fieldName, fieldValue) => {
    set({
      nodes: get().nodes.map((node) => {
        if (node.id === nodeId) {
          return {
            ...node,
            data: {
              ...node.data,
              [fieldName]: fieldValue,
            },
          };
        }
        return node;
      }),
    });
  },

  deleteNode: (nodeId) => {
    get().recordHistory();
    set({
      nodes: get().nodes.filter((node) => node.id !== nodeId),
      edges: get().edges.filter(
        (edge) => edge.source !== nodeId && edge.target !== nodeId
      ),
    });
  },

  clearCanvas: () => {
    if (get().nodes.length === 0 && get().edges.length === 0) return;
    get().recordHistory();
    set({
      nodes: [],
      edges: [],
    });
  },

  undo: () => {
    const { past, future, nodes, edges } = get();
    if (past.length === 0) return;

    const previous = past[past.length - 1];
    const newPast = past.slice(0, past.length - 1);

    const currentSnapshot = {
      nodes: JSON.parse(JSON.stringify(nodes)),
      edges: JSON.parse(JSON.stringify(edges)),
    };

    set({
      nodes: previous.nodes,
      edges: previous.edges,
      past: newPast,
      future: [currentSnapshot, ...future],
    });
  },

  redo: () => {
    const { past, future, nodes, edges } = get();
    if (future.length === 0) return;

    const next = future[0];
    const newFuture = future.slice(1);

    const currentSnapshot = {
      nodes: JSON.parse(JSON.stringify(nodes)),
      edges: JSON.parse(JSON.stringify(edges)),
    };

    set({
      nodes: next.nodes,
      edges: next.edges,
      past: [...past, currentSnapshot],
      future: newFuture,
    });
  },
}));
