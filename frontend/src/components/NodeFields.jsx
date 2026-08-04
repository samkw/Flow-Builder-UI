import { useStore } from "../store/useStore";

export const NodeFields = ({ id, data = {}, fields = [] }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);

  if (!fields || fields.length === 0) return null;

  return (
    <div className="node-fields-list">
      {fields.map((field) => {
        const val =
          data[field.name] !== undefined
            ? data[field.name]
            : field.defaultValue ?? "";

        const handleChange = (e) => {
          const newval =
            field.type === "number" ? Number(e.target.value) : e.target.value;
          updateNodeField(id, field.name, newval);
        };

        return (
          <div key={field.name} className="field-group">
            {field.label && (
              <label htmlFor={`${id}-${field.name}`} className="field-label">
                {field.label}
              </label>
            )}

            {field.type === "select" ? (
              <select
                id={`${id}-${field.name}`}
                value={val}
                onChange={handleChange}
                className="field-input field-select"
              >
                {field.options.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            ) : field.type === "textarea" ? (
              <textarea
                id={`${id}-${field.name}`}
                value={val}
                onChange={handleChange}
                placeholder={field.placeholder || ""}
                rows={3}
                className="field-input field-textarea"
              />
            ) : field.type === "number" ? (
              <input
                id={`${id}-${field.name}`}
                type="number"
                value={val}
                onChange={handleChange}
                placeholder={field.placeholder || ""}
                className="field-input"
              />
            ) : (
              <input
                id={`${id}-${field.name}`}
                type="text"
                value={val}
                onChange={handleChange}
                placeholder={field.placeholder || ""}
                className="field-input"
              />
            )}
          </div>
        );
      })}
    </div>
  );
};
