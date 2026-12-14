const DEFAULT_YOWYOB_ACCOUNT_URL = "https://dev.yowyob.com";

export const YOWYOB_ACCOUNT_URL =
  process.env.NEXT_PUBLIC_YOWYOB_ACCOUNT_URL?.trim() || DEFAULT_YOWYOB_ACCOUNT_URL;
