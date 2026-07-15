import { getDefaultHeaders } from "@/lib/api";
import { withAppBasePath } from "@/lib/basePath";
import type { InvitationDto } from "@/lib-spare/models/InvitationDto";

export type JsonObject = Record<string, unknown>;

export type MaterialRequestItemDto = JsonObject & {
  id?: string;
  productId: string;
  quantityRequested?: number;
  quantityApproved?: number;
  quantityIssued?: number;
  quantityReturned?: number;
  note?: string;
};

export type MaterialRequestDto = JsonObject & {
  id: string;
  agencyId?: string;
  departmentId?: string;
  requestedBy?: string;
  reasonCode?: string;
  reasonText?: string;
  expectedReturnAt?: string;
  status?: string;
  items?: MaterialRequestItemDto[];
  createdAt?: string;
  updatedAt?: string;
};

export type DepartmentDto = JsonObject & {
  id: string;
  agencyId: string;
  code?: string;
  name?: string;
  description?: string;
  active?: boolean;
  createdAt?: string;
  updatedAt?: string;
};

export type DepartmentMemberDto = JsonObject & {
  id?: string;
  departmentId?: string;
  userId: string;
  userName?: string;
  userEmail?: string;
  roleName?: string;
  joinedAt?: string;
};

export type WorkflowRequestDto = JsonObject & {
  id: string;
  type?: string;
  status?: string;
  requestedBy?: string;
  payloadJson?: string;
  createdAt?: string;
  updatedAt?: string;
};

export type TraceEventDto = JsonObject & {
  id?: string;
  action?: string;
  message?: string;
  createdAt?: string;
};

export type ProductLocation = JsonObject & {
  id?: string;
  agencyId: string;
  productId: string;
  binCode: string;
  quantity?: number;
  note?: string;
  updatedAt?: string;
};

export type WarehouseLayout = JsonObject & {
  id?: string;
  agencyId?: string;
  type?: string;
  width?: number;
  height?: number;
  layout?: JsonObject;
  rackCategories?: Record<string, string>;
  updatedAt?: string;
};

export type AnalyticsRecommendation = JsonObject & {
  id?: string;
  productId?: string;
  productName?: string;
  productSku?: string;
  categoryId?: string;
  categoryName?: string;
  currentQty?: number;
  minQty?: number;
  recommendedQty?: number;
  reason?: string;
  updatedAt?: string;
};

export type Department = DepartmentDto;
export type DepartmentMember = DepartmentMemberDto;

export type PurchaseOrderLine = JsonObject & {
  id: string;
  productId: string;
  productName: string;
  sku: string;
  qty: number;
  unitPrice?: number;
  note?: string;
};

export type PurchaseOrder = JsonObject & {
  id: string;
  poNumber: string;
  supplierId?: string;
  supplierName: string;
  supplierAddress?: string;
  agencyId?: string;
  status?: string;
  expectedAt?: string;
  notes?: string;
  lines?: PurchaseOrderLine[];
  createdAt?: string;
  updatedAt?: string;
};

export type CreatePurchaseOrderLineInput = JsonObject & {
  productId: string;
  productName?: string;
  sku?: string;
  qty: number;
  unitPrice?: number;
  note?: string;
};

export type CreatePurchaseOrderInput = JsonObject & {
  supplierId?: string;
  supplierName?: string;
  agencyId?: string;
  expectedAt?: string;
  notes?: string;
  lines?: CreatePurchaseOrderLineInput[];
};

export type ReceiptLine = JsonObject & {
  id: string;
  poLineId: string;
  productId: string;
  productName: string;
  sku: string;
  orderedQty: number;
  receivedQty: number;
  note?: string;
};

export type Receipt = JsonObject & {
  id: string;
  receiptNumber: string;
  poId: string;
  poNumber: string;
  agencyId?: string;
  supplierId?: string;
  supplierName?: string;
  supplierAddress?: string;
  status?: string;
  stockPosted?: boolean;
  receivedAt?: string;
  note?: string;
  lines?: ReceiptLine[];
  createdAt?: string;
  updatedAt?: string;
};

export type CreateReceiptLineInput = JsonObject & {
  poLineId?: string;
  productId?: string;
  productName?: string;
  sku?: string;
  orderedQty?: number;
  receivedQty?: number;
  note?: string;
};

export type CreateReceiptInput = JsonObject & {
  poId?: string;
  poNumber?: string;
  agencyId?: string;
  supplierId?: string;
  supplierName?: string;
  supplierAddress?: string;
  status?: string;
  receivedAt?: string;
  note?: string;
  lines?: CreateReceiptLineInput[];
};

export type SendInvitationRequest = JsonObject & {
  email?: string;
  role?: string;
  roleId?: string;
  organizationId?: string;
  agencyId?: string;
};

type ApiEnvelope<T> = {
  success?: boolean;
  data?: T;
  message?: string;
  errorCode?: string;
};

const unwrap = <T,>(payload: ApiEnvelope<T> | T | null): T => {
  if (
    payload &&
    typeof payload === "object" &&
    !Array.isArray(payload) &&
    "data" in payload
  ) {
    return (payload as ApiEnvelope<T>).data as T;
  }
  return payload as T;
};

const parseResponsePayload = async (response: Response) => {
  const contentType = response.headers.get("content-type") || "";
  if (contentType.toLowerCase().includes("application/json")) {
    return response.json().catch(() => null);
  }
  return response.text().catch(() => "");
};

const createApiError = <T,>(
  response: Response,
  payload: ApiEnvelope<T> | T | null,
) => {
  const message =
    payload &&
    typeof payload === "object" &&
    !Array.isArray(payload) &&
    "message" in payload &&
    typeof (payload as ApiEnvelope<T>).message === "string"
      ? (payload as ApiEnvelope<T>).message
      : response.statusText;
  const error = new Error(message);
  (error as Error & { status?: number; statusText?: string; body?: unknown; url?: string }).status =
    response.status;
  (error as Error & { statusText?: string }).statusText = response.statusText;
  (error as Error & { body?: unknown }).body = payload || undefined;
  (error as Error & { url?: string }).url = response.url;
  return error;
};

const request = async <T,>(
  path: string,
  init: RequestInit = {},
): Promise<T> => {
  const headers = new Headers(init.headers);
  Object.entries(getDefaultHeaders()).forEach(([key, value]) => headers.set(key, value));

  const body = init.body;
  const isForm = typeof FormData !== "undefined" && body instanceof FormData;
  const isBinary =
    (typeof Blob !== "undefined" && body instanceof Blob) ||
    body instanceof ArrayBuffer;
  if (body !== undefined && !isForm && !isBinary && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }

  const response = await fetch(withAppBasePath(path), {
    ...init,
    headers,
    body,
  });
  const payload = (await parseResponsePayload(response)) as ApiEnvelope<T> | T | null;
  if (!response.ok) {
    throw createApiError(response, payload);
  }
  return unwrap<T>(payload);
};

const requestJson = <T,>(path: string, body: unknown, method = "POST") =>
  request<T>(path, { method, body: JSON.stringify(body) });

const queryString = (params: Record<string, string | number | boolean | null | undefined>) => {
  const search = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      search.set(key, String(value));
    }
  });
  const value = search.toString();
  return value ? `?${value}` : "";
};

const sparePath = (path: string) => `/api/spare${path}`;
const enc = (value: string) => encodeURIComponent(value);

export const MaterialOperationsControllerService = {
  listMaterialRequests: (agencyId?: string, departmentId?: string, status?: string) =>
    request<MaterialRequestDto[]>(
      sparePath(`/material-requests${queryString({ agencyId, departmentId, status })}`),
    ),
  createMaterialRequest: (requestBody: JsonObject) =>
    requestJson<MaterialRequestDto>(sparePath("/material-requests"), requestBody),
  registerReturn: (id: string, requestBody: JsonObject) =>
    requestJson<MaterialRequestDto>(
      sparePath(`/material-requests/${enc(id)}/return`),
      requestBody,
    ),
  reject1: (id: string, requestBody: JsonObject = {}) =>
    requestJson<MaterialRequestDto>(
      sparePath(`/material-requests/${enc(id)}/reject`),
      requestBody,
    ),
  issue: (id: string, requestBody: JsonObject) =>
    requestJson<MaterialRequestDto>(
      sparePath(`/material-requests/${enc(id)}/issue`),
      requestBody,
    ),
  close: (id: string, requestBody: JsonObject = {}) =>
    requestJson<MaterialRequestDto>(
      sparePath(`/material-requests/${enc(id)}/close`),
      requestBody,
    ),
  approve1: (id: string) =>
    request<MaterialRequestDto>(sparePath(`/material-requests/${enc(id)}/approve`), {
      method: "POST",
    }),
  listDepartments: (agencyId?: string, active?: boolean) =>
    request<DepartmentDto[]>(sparePath(`/departments${queryString({ agencyId, active })}`)),
  createDepartment: (requestBody: JsonObject) =>
    requestJson<DepartmentDto>(sparePath("/departments"), requestBody),
  updateDepartment: (id: string, requestBody: JsonObject) =>
    requestJson<DepartmentDto>(sparePath(`/departments/${enc(id)}`), requestBody, "PATCH"),
  deleteDepartment: (id: string) =>
    request<void>(sparePath(`/departments/${enc(id)}`), { method: "DELETE" }),
  listDepartmentMembers: (id: string) =>
    request<DepartmentMemberDto[]>(sparePath(`/departments/${enc(id)}/members`)),
  addDepartmentMember: (id: string, requestBody: JsonObject) =>
    requestJson<DepartmentMemberDto>(sparePath(`/departments/${enc(id)}/members`), requestBody),
  removeDepartmentMember: (id: string, userId: string) =>
    request<void>(sparePath(`/departments/${enc(id)}/members/${enc(userId)}`), {
      method: "DELETE",
    }),
  getMaterialRequest: (id: string) =>
    request<MaterialRequestDto>(sparePath(`/material-requests/${enc(id)}`)),
  listTraceEvents: (id: string) =>
    request<TraceEventDto[]>(sparePath(`/material-requests/${enc(id)}/trace-events`)),
};

export const WorkflowControllerService = {
  list: (status?: string, type?: string) =>
    request<WorkflowRequestDto[]>(sparePath(`/workflow/requests${queryString({ status, type })}`)),
  create: (requestBody: JsonObject) =>
    requestJson<WorkflowRequestDto>(sparePath("/workflow/requests"), requestBody),
  approve: (id: string) =>
    request<WorkflowRequestDto>(sparePath(`/workflow/requests/${enc(id)}/approve`), {
      method: "POST",
    }),
  reject: (id: string) =>
    request<WorkflowRequestDto>(sparePath(`/workflow/requests/${enc(id)}/reject`), {
      method: "POST",
    }),
};

export const WarehousesService = {
  listProductLocations: (agencyId: string) =>
    request<ProductLocation[]>(sparePath(`/warehouses/${enc(agencyId)}/product-locations`)),
  listLocationsForProduct: (productId: string) =>
    request<ProductLocation[]>(sparePath(`/warehouses/products/${enc(productId)}/locations`)),
  upsertProductLocation: (
    agencyId: string,
    productId: string,
    requestBody: JsonObject,
  ) =>
    requestJson<ProductLocation>(
      sparePath(`/warehouses/${enc(agencyId)}/product-locations/${enc(productId)}`),
      requestBody,
      "PUT",
    ),
  getLayout: (agencyId: string) =>
    request<WarehouseLayout>(sparePath(`/warehouses/${enc(agencyId)}/layout`)),
  putLayout: (agencyId: string, requestBody: JsonObject) =>
    requestJson<WarehouseLayout>(
      sparePath(`/warehouses/${enc(agencyId)}/layout`),
      requestBody,
      "PUT",
    ),
};

export const AnalyticsService = {
  listReorderRecommendations: (agencyId: string) =>
    request<AnalyticsRecommendation[]>(
      sparePath(`/analytics/reorder-recommendations${queryString({ agencyId })}`),
    ),
  recomputeReorderRecommendations: (agencyId: string, days?: number) =>
    request<AnalyticsRecommendation[]>(
      sparePath(
        `/analytics/reorder-recommendations/recompute${queryString({ agencyId, days })}`,
      ),
      { method: "POST" },
    ),
};

export const DepartmentsService = {
  list: (agencyId?: string) =>
    MaterialOperationsControllerService.listDepartments(agencyId, undefined),
  create: (requestBody: JsonObject) =>
    MaterialOperationsControllerService.createDepartment(requestBody),
  update: (id: string, requestBody: JsonObject) =>
    MaterialOperationsControllerService.updateDepartment(id, requestBody),
  delete: (id: string) => MaterialOperationsControllerService.deleteDepartment(id),
  listMembers: (departmentId: string) =>
    MaterialOperationsControllerService.listDepartmentMembers(departmentId),
  assignMember: (departmentId: string, userId: string) =>
    MaterialOperationsControllerService.addDepartmentMember(departmentId, { userId }),
  removeMember: (departmentId: string, userId: string) =>
    MaterialOperationsControllerService.removeDepartmentMember(departmentId, userId),
};

export const PurchaseOrdersService = {
  list: (params: { q?: string; status?: string } = {}) =>
    request<PurchaseOrder[]>(sparePath(`/purchase-orders${queryString(params)}`)),
  get: (id: string) => request<PurchaseOrder>(sparePath(`/purchase-orders/${enc(id)}`)),
  create: (requestBody: CreatePurchaseOrderInput) =>
    requestJson<PurchaseOrder>(sparePath("/purchase-orders"), requestBody),
  updateStatus: (id: string, status: string) =>
    requestJson<PurchaseOrder>(
      sparePath(`/purchase-orders/${enc(id)}/status`),
      { status },
      "PATCH",
    ),
  delete: (id: string) =>
    request<void>(sparePath(`/purchase-orders/${enc(id)}`), { method: "DELETE" }),
};

export const ReceiptsService = {
  list: (params: { poId?: string; stockPosted?: boolean } = {}) =>
    request<Receipt[]>(sparePath(`/receipts${queryString(params)}`)),
  get: (id: string) => request<Receipt>(sparePath(`/receipts/${enc(id)}`)),
  create: (requestBody: CreateReceiptInput) =>
    requestJson<Receipt>(sparePath("/receipts"), requestBody),
  postToStock: (id: string) =>
    request<Receipt>(sparePath(`/receipts/${enc(id)}/post-to-stock`), {
      method: "PATCH",
    }),
};

export const InvitationsService = {
  send: (requestBody: SendInvitationRequest) =>
    requestJson<InvitationDto>(sparePath("/invitations"), requestBody),
  validate: (token: string) =>
    request<InvitationDto>(sparePath(`/invitations/validate/${enc(token)}`)),
  list: () => request<InvitationDto[]>(sparePath("/invitations")),
  cancel: (id: string) =>
    request<void>(sparePath(`/invitations/${enc(id)}`), { method: "DELETE" }),
};
