export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          email: string
          full_name: string
          role: 'client' | 'admin'
          is_active: boolean
          totp_secret: string | null
          totp_enabled: boolean
          totp_verified: boolean
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['profiles']['Row'], 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['profiles']['Insert']>
      }
      integrations: {
        Row: {
          id: string
          user_id: string
          type: 'google_business' | 'ga4'
          status: 'active' | 'inactive' | 'error' | 'pending'
          account_id: string | null
          account_name: string | null
          access_token: string | null
          refresh_token: string | null
          token_expires_at: string | null
          last_synced_at: string | null
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['integrations']['Row'], 'id' | 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['integrations']['Insert']>
      }
      gbp_metrics: {
        Row: {
          id: string
          integration_id: string
          user_id: string
          date: string
          business_impressions_desktop_maps: number
          business_impressions_desktop_search: number
          business_impressions_mobile_maps: number
          business_impressions_mobile_search: number
          call_clicks: number
          website_clicks: number
          direction_requests: number
          business_bookings: number
          business_food_orders: number
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['gbp_metrics']['Row'], 'id' | 'created_at'>
        Update: Partial<Database['public']['Tables']['gbp_metrics']['Insert']>
      }
      website_metrics: {
        Row: {
          id: string
          integration_id: string
          user_id: string
          date: string
          sessions: number
          users: number
          new_users: number
          pageviews: number
          bounce_rate: number
          avg_session_duration: number
          organic_sessions: number
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['website_metrics']['Row'], 'id' | 'created_at'>
        Update: Partial<Database['public']['Tables']['website_metrics']['Insert']>
      }
      gbp_reviews: {
        Row: {
          id: string
          integration_id: string
          user_id: string
          average_rating: number
          total_review_count: number
          snapshot_date: string
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['gbp_reviews']['Row'], 'id' | 'created_at'>
        Update: Partial<Database['public']['Tables']['gbp_reviews']['Insert']>
      }
      sync_logs: {
        Row: {
          id: string
          integration_id: string
          user_id: string
          status: 'success' | 'error' | 'running'
          records_synced: number
          error_message: string | null
          started_at: string
          completed_at: string | null
        }
        Insert: Omit<Database['public']['Tables']['sync_logs']['Row'], 'id'>
        Update: Partial<Database['public']['Tables']['sync_logs']['Insert']>
      }
    }
  }
}
