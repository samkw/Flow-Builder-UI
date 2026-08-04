import { useState } from "react";
import {
  NODE_CONFIGS,
  NODE_CATEGORIES,
} from "../config/nodeConfig";
import {
  ChevronLeft,
  ChevronRight,
  Search,
  GripVertical,
  Layers,
  Sparkles,
  SlidersHorizontal,
  ArrowRightLeft,
} from "lucide-react";
import "../styles/drawer.css";

const CATEGORY_ICONS = {
  all: Layers,
  io: ArrowRightLeft,
  ai: Sparkles,
  logic: SlidersHorizontal,
  data: Layers,
};

export const DrawerToolbar = () => {
  const [isExpanded, setIsExpanded] = useState(true);
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const onDragStart = (event, nodeType) => {
    const appData = { nodeType };
    event.dataTransfer.setData(
      "application/reactflow",
      JSON.stringify(appData)
    );
    event.dataTransfer.effectAllowed = "move";
  };

  const nodeEntries = Object.values(NODE_CONFIGS);

  const filteredNodes = nodeEntries.filter((node) => {
    const matchesCategory =
      activeCategory === "all" || node.category === activeCategory;
    const matchesSearch =
      node.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      node.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <aside className={`canva-drawer ${isExpanded ? "expanded" : "collapsed"}`}>
      {/* Drawer Toggle */}
      <button
        className="drawer-toggle-btn"
        onClick={() => setIsExpanded(!isExpanded)}
        title={isExpanded ? "Collapse Sidebar" : "Expand Sidebar"}
      >
        {isExpanded ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
      </button>

      {/* Primary Rail */}
      <div className="drawer-rail">
        {NODE_CATEGORIES.map((cat) => {
          const IconComp = CATEGORY_ICONS[cat.id] || Layers;
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              className={`rail-item ${isActive ? "active" : ""}`}
              onClick={() => {
                setActiveCategory(cat.id);
                if (!isExpanded) setIsExpanded(true);
              }}
              title={cat.label}
            >
              <IconComp size={22} />
              <span className="rail-label">{cat.label}</span>
            </button>
          );
        })}
      </div>

      {/* Expanded Sub-Panel */}
      {isExpanded && (
        <div className="drawer-panel">
          <div className="panel-header">
            <h3 className="panel-title">Node Library</h3>
            <span className="node-count-badge">{filteredNodes.length} nodes</span>
          </div>

          {/* Search Box */}
          <div className="drawer-search-box">
            <Search size={16} className="search-icon" />
            <input
              type="text"
              placeholder="Search components..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="drawer-search-input"
            />
          </div>

          {/* Node Cards Grid */}
          <div className="drawer-nodes-grid">
            {filteredNodes.map((node) => {
              const Icon = node.icon;
              return (
                <div
                  key={node.type}
                  className="draggable-node-card"
                  onDragStart={(e) => onDragStart(e, node.type)}
                  draggable
                  style={{ "--card-accent": node.color }}
                >
                  <div className="drag-handle-dots">
                    <GripVertical size={16} />
                  </div>

                  <div
                    className="card-icon-box"
                    style={{
                      color: node.color,
                      backgroundColor: `${node.color}15`,
                    }}
                  >
                    <Icon size={24} />
                  </div>

                  <div className="card-info">
                    <div className="card-title-row">
                      <span className="card-title">{node.title}</span>
                    </div>
                    <p className="card-desc">{node.description}</p>
                  </div>
                </div>
              );
            })}

            {filteredNodes.length === 0 && (
              <div className="no-nodes-found">
                <p>No nodes matching search.</p>
              </div>
            )}
          </div>
        </div>
      )}
    </aside>
  );
};
