export type FaqStatus = "published" | "draft";

export type UserRole = "super_admin" | "editor" | "viewer";

export type FaqTopic =
  | "installation"
  | "maintenance"
  | "electricity_consumption"
  | "operating_cost"
  | "warranty"
  | "lifespan"
  | "customisation"
  | "capacity"
  | "subsidies"
  | "roi"
  | "service_locations"
  | "support"
  | "safety";

export interface FaqRevision {
  revisionId: string;
  question: string;
  answer: string;
  updatedAt: string;
  updatedBy: string;
}

export interface FaqEntity {
  id: string;
  serviceId: string;
  serviceSlug: string;
  question: string;
  answer: string;
  displayOrder: number;
  status: FaqStatus;
  isFeatured: boolean;
  isDeleted?: boolean;
  seoKeywords?: string[];
  scheduledAt?: string | null;
  revisions?: FaqRevision[];
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  updatedBy: string;
}

/** Legacy & Component Support */
export interface FaqItem {
  id: string;
  q: string;
  a: string;
  topic: FaqTopic;
  category?: string;
  wordCount?: number;
  status?: FaqStatus;
  displayOrder?: number;
  serviceSlug?: string;
}

export interface FaqSchemaQuestion {
  "@type": "Question";
  name: string;
  acceptedAnswer: {
    "@type": "Answer";
    text: string;
  };
}

export interface FaqSchemaLD {
  "@context": "https://schema.org";
  "@type": "FAQPage";
  mainEntity: FaqSchemaQuestion[];
}

export type ServiceFaqMap = Record<string, FaqItem[]>;
