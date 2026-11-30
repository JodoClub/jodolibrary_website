export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "https://api.jodolibrary.in/api/v1";

export const ENTITY_ID = process.env.NEXT_PUBLIC_ENTITY_ID ?? "200";

const TOKEN_STORAGE_KEY = "jodo_super_admin_jwt_v1";
const ADMIN_INFO_STORAGE_KEY = "jodo_super_admin_profile_v1";

export interface AdminUserInfo {
  id: string;
  fullName: string;
  email: string;
  role: string;
}

export interface SuperAdminLoginResponse {
  success: boolean;
  token: string;
  admin: AdminUserInfo;
}

export interface AdminOverviewStats {
  totalLibraries: number;
  activeLibraries: number;
  totalOwners: number;
  totalStudents: number;
  enrolledStudents: number;
  totalCities: number;
  totalSeats: number;
  occupiedSeats: number;
  availableSeats: number;
  activeSubscriptions: number;
  expiredSubscriptions: number;
  totalRevenue: number;
  thisMonthRevenue: number;
  todayAttendanceCount: number;
  pendingPaymentRequests: number;
}

export interface PaymentModeSplit {
  upiCount: number;
  upiAmount: number;
  cashCount: number;
  cashAmount: number;
}

export interface CityMetric {
  city: string;
  librariesCount: number;
  ownersCount: number;
  studentsCount: number;
  totalSeats: number;
  occupiedSeats: number;
  totalRevenue: number;
}

export interface GrowthPoint {
  monthKey: string;
  label: string;
  newLibraries: number;
  newStudents: number;
  revenue: number;
}

export interface AttendanceTrendPoint {
  date: string;
  label: string;
  checkIns: number;
}

export interface LibraryOwnerRow {
  id: string;
  ownerUserId: string;
  libraryName: string;
  branchName: string | null;
  ownerName: string;
  ownerEmail: string | null;
  ownerMobile: string | null;
  city: string;
  area: string | null;
  address: string;
  totalSeats: number;
  occupiedSeats: number;
  activeStudents: number;
  totalCollected: number;
  thisMonthCollected: number;
  monthlyPrice: number;
  isActive: boolean;
  ownerActive: boolean;
  upiConfigured: boolean;
  upiId: string | null;
  createdAt: string;
}

export interface StudentRow {
  id: string;
  userId: string;
  studentCode: string;
  fullName: string;
  phone: string | null;
  email: string | null;
  examCategory: string | null;
  gender: string | null;
  libraryId: string | null;
  libraryName: string | null;
  city: string | null;
  seatLabel: string | null;
  membershipStatus: string;
  validTill: string | null;
  monthlyFee: number | null;
  paymentStatus: string;
  totalAttendanceDays: number;
  isActive: boolean;
  createdAt: string;
}

export interface CollectionAuditRow {
  id: string;
  libraryId: string;
  libraryName: string;
  studentId: string;
  studentName: string;
  studentCode: string;
  amount: number;
  paymentMode: string;
  collectionDate: string;
  remarks: string | null;
  createdAt: string;
}

export interface PaymentRequestAuditRow {
  id: string;
  libraryId: string;
  libraryName: string;
  studentId: string;
  studentName: string;
  amount: number;
  paymentMode: string;
  status: string;
  referenceNote: string | null;
  rejectionReason: string | null;
  createdAt: string;
}

export interface SuperAdminOverviewResponse {
  success: boolean;
  generatedAt: string;
  stats: AdminOverviewStats;
  paymentModeSplit: PaymentModeSplit;
  cities: CityMetric[];
  growthSeries: GrowthPoint[];
  attendanceSeries: AttendanceTrendPoint[];
  libraries: LibraryOwnerRow[];
  students: StudentRow[];
  recentCollections: CollectionAuditRow[];
  paymentRequests: PaymentRequestAuditRow[];
}

export interface ActionResult {
  success: boolean;
  message: string;
  id: string;
  active: boolean;
}

export class ApiError extends Error {
  status: number;
  code?: string;

  constructor(message: string, status: number, code?: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
  }
}

export function loadStoredSession(): { token: string; admin: AdminUserInfo } | null {
  if (typeof window === "undefined") return null;
  try {
    const token = window.localStorage.getItem(TOKEN_STORAGE_KEY);
    const rawAdmin = window.localStorage.getItem(ADMIN_INFO_STORAGE_KEY);
    if (!token || !rawAdmin) return null;
    const admin = JSON.parse(rawAdmin) as AdminUserInfo;
    if (!admin?.email) return null;
    return { token, admin };
  } catch {
    return null;
  }
}

export function saveStoredSession(token: string, admin: AdminUserInfo): void {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(TOKEN_STORAGE_KEY, token);
  window.localStorage.setItem(ADMIN_INFO_STORAGE_KEY, JSON.stringify(admin));
}

export function clearStoredSession(): void {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(TOKEN_STORAGE_KEY);
  window.localStorage.removeItem(ADMIN_INFO_STORAGE_KEY);
}

async function parseErrorMessage(response: Response): Promise<{ message: string; code?: string }> {
  try {
    const json = (await response.json()) as {
      message?: string;
      code?: string;
      fieldErrors?: Record<string, string>;
    };
    if (json.fieldErrors) {
      const firstFieldErr = Object.values(json.fieldErrors)[0];
      if (firstFieldErr) return { message: firstFieldErr, code: json.code };
    }
    return {
      message: json.message || `Request failed (${response.status})`,
      code: json.code,
    };
  } catch {
    return { message: `Request failed with HTTP ${response.status}` };
  }
}

function baseHeaders(token?: string): HeadersInit {
  const h: Record<string, string> = {
    Accept: "application/json",
    "Content-Type": "application/json",
    "X-Entity-Id": ENTITY_ID,
  };
  if (token) {
    h.Authorization = `Bearer ${token}`;
  }
  return h;
}

export async function loginSuperAdmin(email: string, password: string): Promise<SuperAdminLoginResponse> {
  const response = await fetch(`${API_BASE_URL}/super-admin/login`, {
    method: "POST",
    headers: baseHeaders(),
    body: JSON.stringify({ email: email.trim(), password }),
  });

  if (!response.ok) {
    const err = await parseErrorMessage(response);
    throw new ApiError(err.message, response.status, err.code);
  }

  return (await response.json()) as SuperAdminLoginResponse;
}

export async function logoutSuperAdmin(token: string): Promise<void> {
  try {
    await fetch(`${API_BASE_URL}/auth/logout`, {
      method: "POST",
      headers: baseHeaders(token),
    });
  } catch {
    // Clearing local session is still safe on network timeout.
  } finally {
    clearStoredSession();
  }
}

export async function fetchSuperAdminOverview(token: string): Promise<SuperAdminOverviewResponse> {
  const response = await fetch(`${API_BASE_URL}/super-admin/overview`, {
    method: "GET",
    headers: baseHeaders(token),
    cache: "no-store",
  });

  if (!response.ok) {
    const err = await parseErrorMessage(response);
    throw new ApiError(err.message, response.status, err.code);
  }

  return (await response.json()) as SuperAdminOverviewResponse;
}

export async function toggleLibraryStatus(
  token: string,
  libraryId: string,
  active: boolean
): Promise<ActionResult> {
  const response = await fetch(`${API_BASE_URL}/super-admin/libraries/${libraryId}/status`, {
    method: "PATCH",
    headers: baseHeaders(token),
    body: JSON.stringify({ active }),
  });

  if (!response.ok) {
    const err = await parseErrorMessage(response);
    throw new ApiError(err.message, response.status, err.code);
  }

  return (await response.json()) as ActionResult;
}

export async function toggleUserStatus(
  token: string,
  userId: string,
  active: boolean
): Promise<ActionResult> {
  const response = await fetch(`${API_BASE_URL}/super-admin/users/${userId}/status`, {
    method: "PATCH",
    headers: baseHeaders(token),
    body: JSON.stringify({ active }),
  });

  if (!response.ok) {
    const err = await parseErrorMessage(response);
    throw new ApiError(err.message, response.status, err.code);
  }

  return (await response.json()) as ActionResult;
}

export async function updateSuperAdminPassword(
  token: string,
  currentPassword: string,
  newPassword: string
): Promise<ActionResult> {
  const response = await fetch(`${API_BASE_URL}/super-admin/change-password`, {
    method: "POST",
    headers: baseHeaders(token),
    body: JSON.stringify({ currentPassword, newPassword }),
  });

  if (!response.ok) {
    const err = await parseErrorMessage(response);
    throw new ApiError(err.message, response.status, err.code);
  }

  return (await response.json()) as ActionResult;
}
