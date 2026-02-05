export async function apiFetch<T>(url: string): Promise<T> {
  const res = await fetch(url, {
    credentials: "include", // important with Clerk
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new Error(err.error || "Network error");
  }

  return res.json() as Promise<T>;
}
