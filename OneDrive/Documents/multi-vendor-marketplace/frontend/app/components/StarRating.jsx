export default function StarRating({ rating }) {
  const fullStars = Math.round(rating);

  return (
    <div>
      {[1,2,3,4,5].map((star) => (
        <span key={star} style={{ color: star <= fullStars ? "gold" : "#ccc" }}>
          ★
        </span>
      ))}
      <span style={{ marginLeft: 6 }}>({rating.toFixed(1)})</span>
    </div>
  );
}
