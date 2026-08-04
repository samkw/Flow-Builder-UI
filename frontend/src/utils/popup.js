import { toast } from "react-toastify";
import { CheckCircle, XCircle, GitBranch } from "lucide-react";

export const showPipelineStatus = (result) => {
  if (!result) return;

  const { num_nodes, num_edges, is_dag } = result;

  toast(
    <div className="pipeline-toast-card">
      <div className="toast-header">
        <GitBranch size={20} className="toast-icon" />
        <span>Pipeline Analysis Result</span>
      </div>

      <div className="toast-metrics">
        <div className="metric-box">
          <span className="metric-label">Nodes</span>
          <span className="metric-value">{num_nodes}</span>
        </div>

        <div className="metric-box">
          <span className="metric-label">Edges</span>
          <span className="metric-value">{num_edges}</span>
        </div>

        <div className="metric-box">
          <span className="metric-label">DAG Status</span>
          <span className={`metric-badge ${is_dag ? "pass" : "fail"}`}>
            {is_dag ? (
              <>
                <CheckCircle size={15} /> Valid DAG
              </>
            ) : (
              <>
                <XCircle size={15} /> Cycle Detected
              </>
            )}
          </span>
        </div>
      </div>
    </div>,
    {
      position: "top-center",
      autoClose: 5000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      className: "glass-toast",
    },
  );
};

export const showInfoToast = (message) => {
  toast.info(message, {
    position: "top-right",
    autoClose: 2500,
    className: "glass-toast-small",
  });
};

export const showSuccessToast = (message) => {
  toast.success(message, {
    position: "top-right",
    autoClose: 2500,
    className: "glass-toast-small",
  });
};

export const showErrorToast = (message) => {
  toast.error(message, {
    position: "top-right",
    autoClose: 3000,
    className: "glass-toast-small",
  });
};
