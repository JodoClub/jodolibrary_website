/**
 * Typed Super Admin API client for future www.jodolibrary.in/admin integration.
 * Ready to connect directly to Spring Boot backend admin endpoints when deployed.
 */

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "https://api.jodolibrary.in/api/v1";

export const ENTITY_ID = process.env.NEXT_PUBLIC_ENTITY_ID || "200";

export interface AdminOverviewStats {
  totalLibraries: number;
  totalOwners: number;
  totalStudents: number;
  totalCities: number;
  activeSubscriptions: number;
}

export interface CityMetric {
  city: string;
  librariesCount: number;
  studentsCount: number;
  totalSeats: number;
}

export interface RegisteredLibraryRow {
  id: string;
  libraryName: string;
  ownerName: string;
  ownerMobile: string;
  city: string;
  totalSeats: number;
  activeStudents: number;
  status: "ACTIVE" | "PENDING" | "SUSPENDED";
  createdAt: string;
}

/**
 * Sample structural preview data displayed until live /admin/* Spring Boot endpoints are connected.
 */
export const PREVIEW_OVERVIEW: AdminOverviewStats = {
  totalLibraries: 0,
  totalOwners: 0,
  totalStudents: 0,
  totalCities: 0,
  activeSubscriptions: 0,
};

export async function fetchAdminDashboardOverview(token: string): Promise<{
  connected: boolean;
  stats: AdminOverviewStats;
  cities: CityMetric[];
  libraries: RegisteredLibraryRow[];
  error?: string;
}> {
  try {
    const res = await fetch(`${API_BASE_URL}/super-admin/overview`, {
      headers: {
        Authorization: `Bearer ${token}`,
        EntityID: ENTITY_ID,
        Accept: "application/json",
      },
      cache: "no-store",
    });

    if (!res.ok) {
      return {
        connected: false,
        stats: PREVIEW_OVERVIEW,
        cities: [],
        libraries: [],
        error: `Super Admin API endpoint returned HTTP ${res.status}. Ready for backend implementation.`,
      };
    }

    const json = (await res.json()) as {
      stats?: AdminOverviewStats;
      cities?: CityMetric[];
      libraries?: RegisteredLibraryRow[];
    };

    return {
      connected: true,
      stats: json.stats ?? PREVIEW_OVERVIEW,
      cities: json.cities ?? [],
      libraries: json.libraries ?? [],
    };
  } catch {
    return {
      connected: false,
      stats: PREVIEW_OVERVIEW,
      cities: [],
      libraries: [],
      error: "Super Admin API endpoint (/super-admin/overview) not yet connected.",
    };
  }
}
