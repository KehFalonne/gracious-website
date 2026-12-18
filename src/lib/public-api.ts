const API_URL =
  process.env.INTERNAL_API_URL ??
  process.env.NEXT_PUBLIC_API_URL ??
  "http://localhost:8000/api/v1";

export async function fetchPublicJson<T>(path: string): Promise<T> {
  const response = await fetch(`${API_URL.replace(/\/$/, "")}${path}`, {
    next: { revalidate: 60 },
  });
  if (!response.ok) throw new Error(`Public API request failed: ${path}`);
  return response.json() as Promise<T>;
}
