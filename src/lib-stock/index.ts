import { getDefaultHeaders } from "@/lib/api";
import { withAppBasePath } from "@/lib/basePath";

export type JsonObject = Record<string, unknown>;

export type MediaAsset = {
  id?: string;
  targetType?: string;
  targetId?: string;
  fileId?: string;
  mimeType?: string;
  position?: number;
  altText?: string;
  imageUrl?: string;
};

export type Product = JsonObject & {
  id?: string;
  sku?: string;
  name?: string;
  description?: string;
  categoryId?: string;
  categoryName?: string;
  unit?: string;
  defaultSalePrice?: number;
  defaultCostPrice?: number;
  minStockLevel?: number | null;
  maxStockLevel?: number | null;
  stockable?: boolean;
  perishable?: boolean;
  imageFileId?: string;
  imageUrl?: string;
  mediaAssets?: MediaAsset[];
  createdAt?: string;
  updatedAt?: string;
};

export type ProductCategory = JsonObject & {
  id?: string;
  code?: string;
  name?: string;
  description?: string;
  parentId?: string;
  createdAt?: string;
  updatedAt?: string;
};

export type ProductRequest = JsonObject & {
  sku?: string;
  name?: string;
  description?: string;
  categoryId?: string;
  unit?: string;
  defaultSalePrice?: number;
  defaultCostPrice?: number;
  minStockLevel?: number;
  maxStockLevel?: number;
  stockable?: boolean;
  perishable?: boolean;
};

export type CategoryRequest = JsonObject & {
  name?: string;
  description?: string;
  parentId?: string;
};

export type StockLevel = JsonObject & {
  id?: string;
  productId?: string;
  productName?: string;
  productSku?: string;
  agencyId?: string;
  quantity?: number;
  availableQuantity?: number;
  lastUpdated?: string;
};

export type StockMovementItem = JsonObject & {
  id?: string;
  productId?: string;
  productName?: string;
  productCode?: string;
  quantity?: number;
  costPrice?: number;
};

export type StockMovement = JsonObject & {
  id?: string;
  organizationId?: string;
  reference?: string;
  type?: string;
  status?: string;
  sourceAgencyId?: string;
  destinationAgencyId?: string;
  thirdPartyId?: string;
  notes?: string;
  items?: StockMovementItem[];
  date?: string;
  validatedAt?: string;
  createdAt?: string;
  updatedAt?: string;
};

export type CreateMovementRequest = JsonObject & {
  reference?: string;
  type?: "IN" | "OUT" | "TRANSFER" | string;
  sourceAgencyId?: string;
  destinationAgencyId?: string;
  thirdPartyId?: string;
  notes?: string;
  items?: StockMovementItem[];
};

export type CreateMediaAssetRequest = JsonObject & {
  targetType?: string;
  targetId?: string;
  fileId?: string;
  mimeType?: string;
  position?: number;
  altText?: string;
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
  const defaultHeaders = getDefaultHeaders();
  Object.entries(defaultHeaders).forEach(([key, value]) => headers.set(key, value));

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

const stockPath = (path: string) => `/api/stock${path}`;

export const ProductCatalogService = {
  getProducts: () => request<Product[]>(stockPath("/products")),
  getProduct: (id: string) =>
    request<Product>(stockPath(`/products/${encodeURIComponent(id)}`)),
  createProduct: (requestBody: ProductRequest) =>
    requestJson<Product>(stockPath("/products"), requestBody),
  updateProduct: (id: string, requestBody: ProductRequest) =>
    requestJson<Product>(
      stockPath(`/products/${encodeURIComponent(id)}`),
      requestBody,
      "PATCH",
    ),
  deleteProduct: (id: string) =>
    request<unknown>(stockPath(`/products/${encodeURIComponent(id)}`), {
      method: "DELETE",
    }),
  getCategories: () => request<ProductCategory[]>(stockPath("/products/categories")),
  createCategory: (requestBody: CategoryRequest) =>
    requestJson<ProductCategory>(stockPath("/products/categories"), requestBody),
  updateCategory: (id: string, requestBody: CategoryRequest) =>
    requestJson<ProductCategory>(
      stockPath(`/products/categories/${encodeURIComponent(id)}`),
      requestBody,
      "PATCH",
    ),
  deleteCategory: (id: string) =>
    request<unknown>(stockPath(`/products/categories/${encodeURIComponent(id)}`), {
      method: "DELETE",
    }),
  getMediaAssets: (targetType: string, targetId: string) =>
    request<MediaAsset[]>(
      stockPath(`/media-assets${queryString({ targetType, targetId })}`),
    ),
  createMediaAsset: (requestBody: CreateMediaAssetRequest) =>
    requestJson<MediaAsset>(stockPath("/media-assets"), requestBody),
};

export const StockLevelsService = {
  getStockLevels: () => request<StockLevel[]>(stockPath("/stock-levels")),
};

export const StockMovementsService = {
  getAllMovements: () => request<StockMovement[]>(stockPath("/movements")),
  createDraft: (requestBody: CreateMovementRequest) =>
    requestJson<StockMovement>(stockPath("/movements"), requestBody),
  validateMovement: (id: string) =>
    request<StockMovement>(
      stockPath(`/movements/${encodeURIComponent(id)}/validate`),
      { method: "POST" },
    ),
};
