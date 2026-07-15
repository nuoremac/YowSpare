export const splitPersonName = (name?: string | null) => {
  const parts = (name || "").trim().split(/\s+/).filter(Boolean);
  return {
    firstName: parts[0] || "",
    lastName: parts.slice(1).join(" "),
  };
};

export const getPersonDisplayName = (person?: {
  firstName?: string | null;
  lastName?: string | null;
  name?: string | null;
  email?: string | null;
} | null) => {
  const fullName = [person?.firstName, person?.lastName].filter(Boolean).join(" ");
  return fullName || person?.name || person?.email || "";
};
