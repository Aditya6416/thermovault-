export interface UpcomingFacility {
  id: string;
  name: string;
  location: string;
  capacity: string;
  expectedDate: string;
  status: "Under Construction" | "Planning Phase" | "Commissioning" | "Completed";
  description: string;
  features: string[];
  image: string;
  displayOrder: number;
  isPublished: boolean;
}

export interface UpcomingFacilitiesPageData {
  headerButtonText: string;
  headerButtonUrl: string;
  headerButtonEnabled: boolean;
  pageTitle: string;
  pageSubtitle: string;
  pageDescription: string;
  facilities: UpcomingFacility[];
}
