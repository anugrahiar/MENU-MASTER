export default function DishCard({ dish, onToggle }) {
  return (
    <div className={`card ${!dish.isPublished ? "card-hidden" : ""}`}>
      <div className="card-img-wrap">
        <img src={dish.imageUrl} alt={dish.dishName} className="card-img" />
        <span className={`status-dot ${dish.isPublished ? "dot-live" : "dot-off"}`} />
        {!dish.isPublished && <div className="card-overlay">HIDDEN</div>}
      </div>

      <div className="card-body">
        <h2 className="dish-name">{dish.dishName}</h2>
        <p className="dish-id">ID #{dish.dishId}</p>

        <div className="card-footer">
          <span className={`badge ${dish.isPublished ? "badge-on" : "badge-off"}`}>
            {dish.isPublished ? "● Live" : "● Hidden"}
          </span>
          <button
            className={`toggle-btn ${dish.isPublished ? "btn-unpublish" : "btn-publish"}`}
            onClick={() => onToggle(dish.dishId)}
          >
            {dish.isPublished ? "Hide" : "Go Live"}
          </button>
        </div>
      </div>
    </div>
  );
}