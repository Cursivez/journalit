

export interface GetReviewRequest {
review: ReviewIdentity

sections: ("summary" | "performance" | "answers" | "goals" | "checklist" | "key_levels" | "key_level_groups" | "market_bias" | "grades" | "reviewed" | "session_log" | "images" | "key_events" | "day_trade_fields" | "trade_review_questions")[]
}
export interface ReviewIdentity {
period: ("day" | "week" | "month" | "quarter" | "year")
period_start: string
}
