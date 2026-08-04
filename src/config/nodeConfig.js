import {
  Download,
  Upload,
  Bot,
  FileText,
  Terminal,
  Sliders,
  GitMerge,
  Clock,
  Filter,
  StickyNote,
} from "lucide-react";

export const NODE_CATEGORIES = [
  { id: "all", label: "All Nodes" },
  { id: "io", label: "I/O" },
  { id: "ai", label: "AI & Text" },
  { id: "logic", label: "Logic & Utils" },
  { id: "data", label: "Data Flow" },
];

export const NODE_CONFIGS = {
  customInput: {
    type: "customInput",
    title: "Input",
    category: "io",
    icon: Download,
    color: "#10b981",
    description: "Pipeline input data source",
    handles: [
      { id: "value", type: "source", position: "right", label: "Data Out" },
    ],
    fields: [
      {
        name: "inputName",
        label: "Name",
        type: "text",
        defaultValue: "input_1",
        placeholder: "Enter input name...",
      },
      {
        name: "inputType",
        label: "Type",
        type: "select",
        options: ["Text", "File", "JSON", "Image"],
        defaultValue: "Text",
      },
    ],
  },

  customOutput: {
    type: "customOutput",
    title: "Output",
    category: "io",
    icon: Upload,
    color: "#10b981",
    description: "Pipeline output destination",
    handles: [
      { id: "value", type: "target", position: "left", label: "Data In" },
    ],
    fields: [
      {
        name: "outputName",
        label: "Name",
        type: "text",
        defaultValue: "output_1",
        placeholder: "Enter output name...",
      },
      {
        name: "outputType",
        label: "Type",
        type: "select",
        options: ["Text", "Image", "File", "JSON"],
        defaultValue: "Text",
      },
    ],
  },

  llm: {
    type: "llm",
    title: "LLM",
    category: "ai",
    icon: Bot,
    color: "#8b5cf6",
    description: "Large Language Model Processor",
    handles: [
      {
        id: "system",
        type: "target",
        position: "left",
        style: { top: "35%" },
        label: "System",
      },
      {
        id: "prompt",
        type: "target",
        position: "left",
        style: { top: "65%" },
        label: "Prompt",
      },
      {
        id: "response",
        type: "source",
        position: "right",
        style: { top: "50%" },
        label: "Response",
      },
    ],
    fields: [
      {
        name: "model",
        label: "Model",
        type: "select",
        options: [
          "GPT-4o",
          "GPT-4o-mini",
          "Claude 3.5 Sonnet",
          "Gemini 1.5 Pro",
        ],
        defaultValue: "GPT-4o",
      },
      {
        name: "systemPrompt",
        label: "System Instructions",
        type: "textarea",
        placeholder: "Enter system instructions...",
        defaultValue: "You are a helpful AI assistant.",
      },
    ],
  },

  text: {
    type: "text",
    title: "Text",
    category: "ai",
    icon: FileText,
    color: "#3b82f6",
    description: "Text input with dynamic {{ variable }} inputs",
    handles: [
      { id: "value", type: "source", position: "right", label: "Text Out" },
    ],
    fields: [
      {
        name: "text",
        label: "Content",
        type: "textarea",
        placeholder: "Type text... Use {{variable}} for input handles",
        defaultValue: "",
      },
    ],
  },

  logger: {
    type: "logger",
    title: "Logger",
    category: "logic",
    icon: Terminal,
    color: "#f59e0b",
    description: "Log incoming payload data",
    handles: [
      { id: "input", type: "target", position: "left", label: "Log In" },
    ],
    fields: [
      {
        name: "logLevel",
        label: "Level",
        type: "select",
        options: ["INFO", "DEBUG", "WARN", "ERROR"],
        defaultValue: "INFO",
      },
      {
        name: "prefix",
        label: "Prefix",
        type: "text",
        defaultValue: "[LOG]",
        placeholder: "Custom prefix...",
      },
    ],
  },

  formatter: {
    type: "formatter",
    title: "Formatter",
    category: "logic",
    icon: Sliders,
    color: "#14b8a6",
    description: "Data format transformer",
    handles: [
      { id: "input", type: "target", position: "left", label: "In" },
      { id: "output", type: "source", position: "right", label: "Out" },
    ],
    fields: [
      {
        name: "format",
        label: "Target Format",
        type: "select",
        options: ["JSON", "Plain Text", "Markdown", "HTML"],
        defaultValue: "JSON",
      },
    ],
  },

  merge: {
    type: "merge",
    title: "Merge",
    category: "data",
    icon: GitMerge,
    color: "#6366f1",
    description: "Merge multiple data streams into one",
    handles: [
      {
        id: "a",
        type: "target",
        position: "left",
        style: { top: "32%" },
        label: "Input A",
      },
      {
        id: "b",
        type: "target",
        position: "left",
        style: { top: "68%" },
        label: "Input B",
      },
      { id: "output", type: "source", position: "right", label: "Merged" },
    ],
    fields: [
      {
        name: "strategy",
        label: "Merge Strategy",
        type: "select",
        options: ["Concatenate", "Combine JSON", "First Available"],
        defaultValue: "Concatenate",
      },
    ],
  },

  delay: {
    type: "delay",
    title: "Delay",
    category: "logic",
    icon: Clock,
    color: "#d97706",
    description: "Delay execution stream",
    handles: [
      { id: "input", type: "target", position: "left", label: "In" },
      { id: "output", type: "source", position: "right", label: "Out" },
    ],
    fields: [
      {
        name: "delayMs",
        label: "Delay (ms)",
        type: "number",
        defaultValue: 1000,
      },
    ],
  },

  filter: {
    type: "filter",
    title: "Filter",
    category: "data",
    icon: Filter,
    color: "#f43f5e",
    description: "Route payloads based on condition",
    handles: [
      { id: "input", type: "target", position: "left", label: "In" },
      {
        id: "pass",
        type: "source",
        position: "right",
        style: { top: "35%" },
        label: "Pass",
      },
      {
        id: "fail",
        type: "source",
        position: "right",
        style: { top: "65%" },
        label: "Fail",
      },
    ],
    fields: [
      {
        name: "condition",
        label: "Condition",
        type: "select",
        options: ["Contains", "Equals", "Not Empty", "Regex"],
        defaultValue: "Contains",
      },
      {
        name: "matchValue",
        label: "Value",
        type: "text",
        placeholder: "Pattern to match...",
        defaultValue: "",
      },
    ],
  },

  note: {
    type: "note",
    title: "Note",
    category: "ai",
    icon: StickyNote,
    color: "#d946ef",
    description: "Sticky note for documentation",
    handles: [],
    fields: [
      {
        name: "content",
        label: "Annotation",
        type: "textarea",
        placeholder: "Write documentation note...",
        defaultValue: "Note details...",
      },
    ],
  },
};
