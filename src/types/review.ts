/** A traveller's review of a completed booking. */
export interface Review {
  id: string
  bookingId: string
  userId: string
  tripSlug: string
  rating: 1 | 2 | 3 | 4 | 5
  body: string | null
  createdAt: string
}

/** The part of a review shown on the booking it belongs to. */
export interface BookingReview {
  rating: number
  body: string | null
}

export interface TripReviewStats {
  average: number | null
  count: number
}
