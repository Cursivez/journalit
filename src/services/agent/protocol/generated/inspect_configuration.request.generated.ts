

export interface InspectConfigurationRequest {

domains: ("session_mode" | "review_templates" | "dashboard_layouts" | "home_layouts" | "option_catalogs" | "settings" | "setups" | "custom_fields" | "session_log_tags" | "accounts" | "prop_challenges" | "dashboard_comparisons" | "mistakes" | "verified_shares")[]

setup_ids?: string[]

verified_shares_before?: string

playbook_max_chars?: number

mistake_names?: string[]

mistake_window_trades?: (25 | 50 | 100)

mistake_date_range?: {
from: string
to: string
}

mistake_notes_max_chars?: number
}
