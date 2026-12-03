import ReviewCard from '../components/ReviewCard'

const REVIEWS = [
  {
    id: 'gen-may-bondoc',
    text: 'All five of us were very satisfied with our massage. It was incredibly relaxing, and we truly enjoyed the experience. I highly recommend this spa—100/10!',
    author: 'GEN MAY BONDOC',
  },
  {
    id: 'maria-maria',
    text: 'I highly recommend this spa. the the staff was friendly. I want to recommend also one of their therapist named Jolly shes nice and have a potential in massage.',
    author: 'MARIA MARIA',
  },
  {
    id: 'annie-idloy',
    text: 'My husband and I just had the best experience at this branch. Staff are very accommodating and the place is so relaxing.',
    author: 'ANNIE IDLOY',
  },
]

function ReviewsScreen() {
  return (
    <section id="reviews" className="reviews-section py-5">
      <div className="container py-3 py-lg-4">
        <h2 className="reviews-title text-center mb-2">
          CLIENT REFLECTIONS
        </h2>
        <p className="reviews-subtitle text-center mb-5">
          Thai Royale Spa was awarded for 3 consecutive years as The Most
          Family-Oriented Spa in the Philippines.
        </p>

        <div className="row g-4">
          {REVIEWS.map((review) => (
            <div key={review.id} className="col-md-6">
              <ReviewCard text={review.text} author={review.author} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ReviewsScreen
