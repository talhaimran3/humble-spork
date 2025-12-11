// e-commerce/frontend/src/pages/AdminPage/components/statCard.jsx
// Updated: Added proper icon handling assumption, no major changes.
import "../../../styles/AdminPage/statCard.css";

const StatCard = ({ title, value, change, icon, color }) => {
  const isPositive = change?.startsWith("+");
  const isNegative = change?.startsWith("-");

  return (
    <div className="stat-card">
      <div className="stat-card-inner">
        <div className="stat-info">
          <p className="stat-title">{title}</p>
          <p className="stat-value">{value}</p>
          {change && (
            <p className={`stat-change ${isPositive ? "positive" : isNegative ? "negative" : ""}`}>
              {isPositive && <span className="arrow-up">↑</span>}
              {isNegative && <span className="arrow-down">↓</span>}
              {change}
            </p>
          )}
        </div>
        <div className={`stat-icon ${color}`}>
          <i data-lucide={icon.toLowerCase().replace("dollar", "dollar-sign")}></i>
        </div>
      </div>
    </div>
  );
};

export default StatCard;