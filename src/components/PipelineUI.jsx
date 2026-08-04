import { useState, useRef, useCallback, useMemo } from "react";
import ReactFlow, { Controls, Background, MiniMap } from "reactflow";
import { useStore } from "../store/useStore";
import { shallow } from "zustand/shallow";

import { ConfigNode } from "./nodes/ConfigNode";
import { TextNode } from "./nodes/TextNode";
import { NODE_CONFIGS } from "../config/nodeConfig";

import "reactflow/dist/style.css";

const gridSize = 20;
const proOptions = { hideAttribution: true };

const selector = (state) => ({
  nodes: state.nodes,
  edges: state.edges,
  getNodeID: state.getNodeID,
  addNode: state.addNode,
  onNodesChange: state.onNodesChange,
  onEdgesChange: state.onEdgesChange,
  onConnect: state.onConnect,
});

export const PipelineUI = () => {
  const reactFlowWrapper = useRef(null);
  const [reactFlowInstance, setReactFlowInstance] = useState(null);

  const {
    nodes,
    edges,
    getNodeID,
    addNode,
    onNodesChange,
    onEdgesChange,
    onConnect,
  } = useStore(selector, shallow);

  const nodeTypes = useMemo(
    () => ({
      customInput: (props) => <ConfigNode {...props} type="customInput" />,
      customOutput: (props) => <ConfigNode {...props} type="customOutput" />,
      llm: (props) => <ConfigNode {...props} type="llm" />,
      text: (props) => <TextNode {...props} />,
      logger: (props) => <ConfigNode {...props} type="logger" />,
      formatter: (props) => <ConfigNode {...props} type="formatter" />,
      merge: (props) => <ConfigNode {...props} type="merge" />,
      delay: (props) => <ConfigNode {...props} type="delay" />,
      filter: (props) => <ConfigNode {...props} type="filter" />,
      note: (props) => <ConfigNode {...props} type="note" />,
    }),
    []
  );

  const getInitNodeData = useCallback((nodeID, type) => {
    const config = NODE_CONFIGS[type];
    const initialData = { id: nodeID, nodeType: type };

    if (config && config.fields) {
      config.fields.forEach((field) => {
        initialData[field.name] = field.defaultValue ?? "";
      });
    }

    return initialData;
  }, []);

  const onDrop = useCallback(
    (event) => {
      event.preventDefault();
      if (!reactFlowInstance || !reactFlowWrapper.current) return;

      const reactFlowBounds = reactFlowWrapper.current.getBoundingClientRect();
      const rawData = event.dataTransfer.getData("application/reactflow");
      if (!rawData) return;

      const appData = JSON.parse(rawData);
      const type = appData?.nodeType;
      if (!type) return;

      const position = reactFlowInstance.project({
        x: event.clientX - reactFlowBounds.left,
        y: event.clientY - reactFlowBounds.top,
      });

      const nodeID = getNodeID(type);

      addNode({
        id: nodeID,
        type,
        position,
        data: getInitNodeData(nodeID, type),
      });
    },
    [reactFlowInstance, addNode, getNodeID, getInitNodeData]
  );

  const onDragOver = useCallback((event) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  }, []);

  return (
    <div className="canvas-wrapper" ref={reactFlowWrapper}>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onDrop={onDrop}
        onDragOver={onDragOver}
        onInit={setReactFlowInstance}
        nodeTypes={nodeTypes}
        proOptions={proOptions}
        snapGrid={[gridSize, gridSize]}
        connectionLineType="smoothstep"
        defaultViewport={{ x: 50, y: 50, zoom: 1 }}
      >
        <Background gap={gridSize} size={1.5} color="var(--grid-dot-color)" />
        <Controls className="glass-controls" />
        <MiniMap
          className="glass-minimap"
          nodeColor={(node) => {
            const config = NODE_CONFIGS[node.type];
            return config ? config.color : "#64748b";
          }}
          maskColor="var(--minimap-mask)"
        />
      </ReactFlow>

      {/* Floating Canvas Legend */}
      <div className="canvas-legend glass-panel">
        <span className="legend-title">Categories</span>
        <div className="legend-items">
          <div className="legend-item">
            <span className="legend-dot" style={{ backgroundColor: "#10b981" }} />
            <span>I/O</span>
          </div>
          <div className="legend-item">
            <span className="legend-dot" style={{ backgroundColor: "#3b82f6" }} />
            <span>Text</span>
          </div>
          <div className="legend-item">
            <span className="legend-dot" style={{ backgroundColor: "#8b5cf6" }} />
            <span>AI LLM</span>
          </div>
          <div className="legend-item">
            <span className="legend-dot" style={{ backgroundColor: "#f59e0b" }} />
            <span>Logic</span>
          </div>
          <div className="legend-item">
            <span className="legend-dot" style={{ backgroundColor: "#6366f1" }} />
            <span>Data</span>
          </div>
        </div>
      </div>
    </div>
  );
};
