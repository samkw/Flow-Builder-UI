import { useState, useMemo, useEffect, useRef } from "react";
import { useUpdateNodeInternals, useReactFlow } from "reactflow";
import { BaseNode } from "../BaseNode";
import { NODE_CONFIGS } from "../../config/nodeConfig";
import { parseText } from "../../utils/parseText";
import { useStore } from "../../store/useStore";

export const TextNode = ({ id, selected, data }) => {
  const [text, setText] = useState(data?.text || "");
  const [nodeWidth, setNodeWidth] = useState(240);
  const textareaRef = useRef(null);

  const updateNodeField = useStore((state) => state.updateNodeField);
  const updateNodeInternals = useUpdateNodeInternals();
  const { setEdges } = useReactFlow();

  const config = NODE_CONFIGS.text;
  const variables = useMemo(() => parseText(text), [text]);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
      const newHeight = Math.max(50, textareaRef.current.scrollHeight);
      textareaRef.current.style.height = `${newHeight}px`;

      const lines = text.split("\n");
      const maxLineLength = Math.max(...lines.map((l) => l.length), 18);
      const newWidth = Math.min(Math.max(230, maxLineLength * 9 + 32), 480);
      setNodeWidth(newWidth);
    }
  }, [text]);

  useEffect(() => {
    updateNodeInternals(id);
  }, [variables, id, updateNodeInternals]);

  useEffect(() => {
    const validHandleIds = new Set(
      variables.map((variable) => `${id}-var-${variable}`)
    );

    setEdges((edges) => {
      return edges.filter((edge) => {
        if (edge.target !== id) return true;
        if (!edge.targetHandle || edge.targetHandle.startsWith(`${id}-var-`)) {
          return validHandleIds.has(edge.targetHandle);
        }
        return true;
      });
    });
  }, [variables, id, setEdges]);

  const handleChange = (e) => {
    const val = e.target.value;
    setText(val);
    updateNodeField(id, "text", val);
  };

  const handles = useMemo(() => {
    const varHandles = variables.map((variable, index) => {
      const topPercentage = `${((index + 1) / (variables.length + 1)) * 100}%`;
      return {
        id: `${id}-var-${variable}`,
        type: "target",
        position: "left",
        style: { top: topPercentage },
        label: variable,
      };
    });

    return [
      ...varHandles,
      {
        id: `${id}-value`,
        type: "source",
        position: "right",
        label: "Output",
      },
    ];
  }, [variables, id]);

  return (
    <div style={{ width: `${nodeWidth}px` }}>
      <BaseNode
        id={id}
        selected={selected}
        config={config}
        handles={handles}
      >
        <div className="field-group">
          <label className="field-label">Text Content</label>
          <textarea
            ref={textareaRef}
            value={text}
            onChange={handleChange}
            placeholder="Type text... e.g. Hello {{name}}"
            className="field-input field-textarea text-node-textarea"
          />
        </div>
      </BaseNode>
    </div>
  );
};
