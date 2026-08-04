import { Handle, Position } from "reactflow";
import { Trash2 } from "lucide-react";
import { useStore } from "../store/useStore";
import "../styles/node.css";

export const BaseNode = ({
  id,
  selected,
  config = {},
  handles = [],
  children,
}) => {
  const deleteNode = useStore((state) => state.deleteNode);

  const {
    title = "Node",
    icon: Icon,
    color = "var(--accent)",
    handles: configHandles = [],
  } = config;

  const activeHandles = handles.length > 0 ? handles : configHandles;

  const getPosition = (posStr) => {
    switch (posStr) {
      case "left":
        return Position.Left;
      case "right":
        return Position.Right;
      case "top":
        return Position.Top;
      case "bottom":
        return Position.Bottom;
      default:
        return Position.Left;
    }
  };

  return (
    <div
      className={`glass-node-container ${selected ? "selected" : ""}`}
      style={{
        "--node-accent": color,
      }}
    >
      {/* Top accent bar */}
      <div className="node-accent-bar" style={{ backgroundColor: color }} />

      {/* Header */}
      <div className="node-header">
        <div className="node-title-group">
          {Icon && (
            <div
              className="node-icon-wrapper"
              style={{ color: color, backgroundColor: `${color}18` }}
            >
              <Icon size={19} />
            </div>
          )}
          <span className="node-title">{title}</span>
        </div>

        <button
          className="node-delete-btn"
          onClick={(e) => {
            e.stopPropagation();
            deleteNode(id);
          }}
          title="Delete Node"
        >
          <Trash2 size={15} />
        </button>
      </div>

      {/* Handles */}
      {activeHandles.map((h, index) => {
        const handlePos = getPosition(h.position);
        const isLeft = h.position === "left";

        return (
          <div key={h.id || index} className="node-handle-wrapper">
            <Handle
              type={h.type || "target"}
              position={handlePos}
              id={h.id}
              style={{
                borderColor: color,
                ...h.style,
              }}
              className="custom-reactflow-handle"
            />
            {h.label && (
              <span
                className={`handle-label ${h.position ? `${h.position}-label` : isLeft ? "left-label" : "right-label"}`}
                style={{ ...h.style }}
              >
                {h.label}
              </span>
            )}
          </div>
        );
      })}

      {/* Content / Fields */}
      <div className="node-content">{children}</div>
    </div>
  );
};
