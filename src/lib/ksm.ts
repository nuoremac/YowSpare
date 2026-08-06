const DEFAULT_KSM_ACCOUNT_URL = "https://ksm.yowyob.com";

export const KSM_ACCOUNT_URL =
  process.env.NEXT_PUBLIC_KSM_ACCOUNT_URL?.trim() || DEFAULT_KSM_ACCOUNT_URL;
