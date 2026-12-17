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
export type ProverbEntryType = 'proverb' | 'idiom';
export type CulturalArticleCategory = 'culture' | 'traditions' | 'names' | 'heritage';
export type KnowledgeCategory = 'vocabulary' | 'expression' | 'grammar' | 'naming' | 'etiquette';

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
      languages: {
        Row: {
          id: string;
          code: string;
          name: string;
          native_name: string;
          description: string | null;
          is_active: boolean;
          is_default: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          code: string;
          name: string;
          native_name: string;
          description?: string | null;
          is_active?: boolean;
          is_default?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          code?: string;
          name?: string;
          native_name?: string;
          description?: string | null;
          is_active?: boolean;
          is_default?: boolean;
          updated_at?: string;
        };
        Relationships: [];
      };
      daily_sessions: {
        Row: {
          id: string;
          language_id: string;
          title: string;
          word_or_phrase: string;
          phonetic_guide: string | null;
          tone_pattern: string | null;
          english_meaning: string;
          usage_example_yoruba: string;
          usage_example_english: string;
          cultural_note: string | null;
          exercise_question: string;
          exercise_options: Json;
          exercise_correct_index: number;
          publish_date: string;
          status: CourseStatus;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          language_id: string;
          title: string;
          word_or_phrase: string;
          phonetic_guide?: string | null;
          tone_pattern?: string | null;
          english_meaning: string;
          usage_example_yoruba: string;
          usage_example_english: string;
          cultural_note?: string | null;
          exercise_question: string;
          exercise_options?: Json;
          exercise_correct_index?: number;
          publish_date?: string;
          status?: CourseStatus;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          title?: string;
          word_or_phrase?: string;
          phonetic_guide?: string | null;
          tone_pattern?: string | null;
          english_meaning?: string;
          usage_example_yoruba?: string;
          usage_example_english?: string;
          cultural_note?: string | null;
          exercise_question?: string;
          exercise_options?: Json;
          exercise_correct_index?: number;
          publish_date?: string;
          status?: CourseStatus;
          updated_at?: string;
        };
        Relationships: [];
      };
      stories: {
        Row: {
          id: string;
          language_id: string;
          title: string;
          slug: string;
          level: CourseLevel;
          summary: string | null;
          yoruba_text: string;
          english_translation: string;
          cultural_explanation: string | null;
          status: CourseStatus;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          language_id: string;
          title: string;
          slug: string;
          level?: CourseLevel;
          summary?: string | null;
          yoruba_text: string;
          english_translation: string;
          cultural_explanation?: string | null;
          status?: CourseStatus;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          title?: string;
          slug?: string;
          level?: CourseLevel;
          summary?: string | null;
          yoruba_text?: string;
          english_translation?: string;
          cultural_explanation?: string | null;
          status?: CourseStatus;
          updated_at?: string;
        };
        Relationships: [];
      };
      proverbs_idioms: {
        Row: {
          id: string;
          language_id: string;
          entry_type: ProverbEntryType;
          yoruba_text: string;
          literal_translation: string;
          english_meaning: string;
          cultural_usage: string | null;
          status: CourseStatus;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          language_id: string;
          entry_type?: ProverbEntryType;
          yoruba_text: string;
          literal_translation: string;
          english_meaning: string;
          cultural_usage?: string | null;
          status?: CourseStatus;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          entry_type?: ProverbEntryType;
          yoruba_text?: string;
          literal_translation?: string;
          english_meaning?: string;
          cultural_usage?: string | null;
          status?: CourseStatus;
          updated_at?: string;
        };
        Relationships: [];
      };
      cultural_articles: {
        Row: {
          id: string;
          language_id: string;
          category: CulturalArticleCategory;
          title: string;
          slug: string;
          summary: string;
          body: string;
          status: CourseStatus;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          language_id: string;
          category?: CulturalArticleCategory;
          title: string;
          slug: string;
          summary: string;
          body: string;
          status?: CourseStatus;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          category?: CulturalArticleCategory;
          title?: string;
          slug?: string;
          summary?: string;
          body?: string;
          status?: CourseStatus;
          updated_at?: string;
        };
        Relationships: [];
      };
      knowledge_entries: {
        Row: {
          id: string;
          language_id: string;
          term: string;
          english_translation: string;
          category: KnowledgeCategory;
          part_of_speech: string | null;
          tone_breakdown: string | null;
          example_yoruba: string | null;
          example_english: string | null;
          cultural_note: string | null;
          status: CourseStatus;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          language_id: string;
          term: string;
          english_translation: string;
          category?: KnowledgeCategory;
          part_of_speech?: string | null;
          tone_breakdown?: string | null;
          example_yoruba?: string | null;
          example_english?: string | null;
          cultural_note?: string | null;
          status?: CourseStatus;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          term?: string;
          english_translation?: string;
          category?: KnowledgeCategory;
          part_of_speech?: string | null;
          tone_breakdown?: string | null;
          example_yoruba?: string | null;
          example_english?: string | null;
          cultural_note?: string | null;
          status?: CourseStatus;
          updated_at?: string;
        };
        Relationships: [];
      };
      translation_logs: {
        Row: {
          id: string;
          language_id: string | null;
          source_lang: 'en' | 'yo';
          target_lang: 'en' | 'yo';
          source_text: string;
          translated_text: string;
          provider: 'verified_library' | 'gemini' | 'fallback';
          user_id: string | null;
          is_promoted: boolean;
          created_at: string;
        };
        Insert: {
          id?: string;
          language_id?: string | null;
          source_lang: 'en' | 'yo';
          target_lang: 'en' | 'yo';
          source_text: string;
          translated_text: string;
          provider?: 'verified_library' | 'gemini' | 'fallback';
          user_id?: string | null;
          is_promoted?: boolean;
          created_at?: string;
        };
        Update: {
          is_promoted?: boolean;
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
