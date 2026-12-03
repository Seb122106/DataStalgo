function ReviewCard({ text, author }) {
  return (
    <article className="review-card h-100">
      <blockquote className="mb-3">
        <p className="review-text mb-0">{text}</p>
      </blockquote>
      <footer className="review-author">{author}</footer>
    </article>
  )
}

export default ReviewCard
