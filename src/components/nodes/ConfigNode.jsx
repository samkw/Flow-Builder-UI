import { BaseNode } from "../BaseNode";
import { NodeFields } from "../NodeFields";
import { NODE_CONFIGS } from "../../config/nodeConfig";

export const ConfigNode = ({ id, type, selected, data }) => {
  const config = NODE_CONFIGS[type] || {
    title: type,
    color: "#64748b",
    handles: [],
    fields: [],
  };

  return (
    <BaseNode id={id} selected={selected} config={config}>
      <NodeFields id={id} data={data} fields={config.fields} />
    </BaseNode>
  );
};
