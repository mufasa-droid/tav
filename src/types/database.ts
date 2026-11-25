export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type UserRole = 'student' | 'instructor' | 'admin';
export type CourseLevel = 'beginner' | 'intermediate' | 'advanced';
export type CourseStatus = 'draft' | 'published' | 'archived';
export type LessonType = 'video' | 'audio' | 'text';
export type PaymentStatus = 'pending' | 'successful' | 'failed' | 'refunded';
export type EnrolmentStatus = 'active' | 'revoked';
export type ProgressStatus = 'not_started' | 'in_progress' | 'completed';
export type WebhookProcessingStatus = 'pending' | 'processed' | 'failed' | 'ignored';

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          full_name: string | null;
          avatar_path: string | null;
          role: UserRole;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          full_name?: string | null;
          avatar_path?: string | null;
          role?: UserRole;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          full_name?: string | null;
          avatar_path?: string | null;
          role?: UserRole;
          updated_at?: string;
        };
        Relationships: [];
      };
      courses: {
        Row: {
          id: string;
          title: string;
          slug: string;
          short_description: string | null;
          description: string | null;
          level: CourseLevel;
          thumbnail_path: string | null;
          price_amount: number;
          currency: string;
          status: CourseStatus;
          created_by: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          title: string;
          slug: string;
          short_description?: string | null;
          description?: string | null;
          level?: CourseLevel;
          thumbnail_path?: string | null;
          price_amount?: number;
          currency?: string;
          status?: CourseStatus;
          created_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          title?: string;
          slug?: string;
          short_description?: string | null;
          description?: string | null;
          level?: CourseLevel;
          thumbnail_path?: string | null;
          price_amount?: number;
          currency?: string;
          status?: CourseStatus;
          created_by?: string | null;
          updated_at?: string;
        };
        Relationships: [];
      };
      modules: {
        Row: {
          id: string;
          course_id: string;
          title: string;
          description: string | null;
          sort_order: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          course_id: string;
          title: string;
          description?: string | null;
          sort_order?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          course_id?: string;
          title?: string;
          description?: string | null;
          sort_order?: number;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      lessons: {
        Row: {
          id: string;
          module_id: string;
          title: string;
          lesson_type: LessonType;
          body: string | null;
          video_provider: string | null;
          video_asset_id: string | null;
          duration_seconds: number | null;
          is_preview: boolean;
          status: CourseStatus;
          sort_order: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          module_id: string;
          title: string;
          lesson_type?: LessonType;
          body?: string | null;
          video_provider?: string | null;
          video_asset_id?: string | null;
          duration_seconds?: number | null;
          is_preview?: boolean;
          status?: CourseStatus;
          sort_order?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          module_id?: string;
          title?: string;
          lesson_type?: LessonType;
          body?: string | null;
          video_provider?: string | null;
          video_asset_id?: string | null;
          duration_seconds?: number | null;
          is_preview?: boolean;
          status?: CourseStatus;
          sort_order?: number;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      lesson_resources: {
        Row: {
          id: string;
          lesson_id: string;
          title: string;
          storage_path: string;
          mime_type: string;
          is_downloadable: boolean;
          sort_order: number;
          created_at: string;
        };
        Insert: {
          id?: string;
          lesson_id: string;
          title: string;
          storage_path: string;
          mime_type: string;
          is_downloadable?: boolean;
          sort_order?: number;
          created_at?: string;
        };
        Update: {
          id?: string;
          lesson_id?: string;
          title?: string;
          storage_path?: string;
          mime_type?: string;
          is_downloadable?: boolean;
          sort_order?: number;
          created_at?: string;
        };
        Relationships: [];
      };
      payments: {
        Row: {
          id: string;
          user_id: string;
          course_id: string;
          provider: string;
          provider_reference: string;
          amount: number;
          currency: string;
          status: PaymentStatus;
          verified_at: string | null;
          metadata: Json;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          course_id: string;
          provider?: string;
          provider_reference: string;
          amount: number;
          currency?: string;
          status?: PaymentStatus;
          verified_at?: string | null;
          metadata?: Json;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          course_id?: string;
          provider?: string;
          provider_reference?: string;
          amount?: number;
          currency?: string;
          status?: PaymentStatus;
          verified_at?: string | null;
          metadata?: Json;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      enrolments: {
        Row: {
          id: string;
          user_id: string;
          course_id: string;
          payment_id: string | null;
          status: EnrolmentStatus;
          starts_at: string;
          granted_by: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          course_id: string;
          payment_id?: string | null;
          status?: EnrolmentStatus;
          starts_at?: string;
          granted_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          course_id?: string;
          payment_id?: string | null;
          status?: EnrolmentStatus;
          starts_at?: string;
          granted_by?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      lesson_progress: {
        Row: {
          id: string;
          user_id: string;
          lesson_id: string;
          status: ProgressStatus;
          last_position_seconds: number;
          completed_at: string | null;
          updated_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          lesson_id: string;
          status?: ProgressStatus;
          last_position_seconds?: number;
          completed_at?: string | null;
          updated_at?: string;
        };
        Update: {
          id?: string;
          user_id?: string;
          lesson_id?: string;
          status?: ProgressStatus;
          last_position_seconds?: number;
          completed_at?: string | null;
          updated_at?: string;
        };
        Relationships: [];
      };
      payment_webhook_events: {
        Row: {
          id: string;
          provider: string;
          provider_event_id: string;
          payload: Json;
          received_at: string;
          processed_at: string | null;
          processing_status: WebhookProcessingStatus;
          error_message: string | null;
        };
        Insert: {
          id?: string;
          provider: string;
          provider_event_id: string;
          payload: Json;
          received_at?: string;
          processed_at?: string | null;
          processing_status?: WebhookProcessingStatus;
          error_message?: string | null;
        };
        Update: {
          id?: string;
          provider?: string;
          provider_event_id?: string;
          payload?: Json;
          received_at?: string;
          processed_at?: string | null;
          processing_status?: WebhookProcessingStatus;
          error_message?: string | null;
        };
        Relationships: [];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      is_admin: {
        Args: { user_id: string };
        Returns: boolean;
      };
      is_enrolled: {
        Args: { user_id: string; course_id: string };
        Returns: boolean;
      };
    };
    Enums: {
      user_role: UserRole;
      course_level: CourseLevel;
      course_status: CourseStatus;
      lesson_type: LessonType;
      payment_status: PaymentStatus;
      enrolment_status: EnrolmentStatus;
      progress_status: ProgressStatus;
      webhook_processing_status: WebhookProcessingStatus;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
}
