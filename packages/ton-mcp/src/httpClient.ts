export async function postJson(
  url: string,
  body: unknown,
  headers: Record<string, string> = {}
): Promise<{ status: number; headers: Headers; data: unknown }> {
  const response = await fetch(url, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      ...headers
    },
    body: JSON.stringify(body)
  });

  const text = await response.text();

  try {
    return { status: response.status, headers: response.headers, data: JSON.parse(text) };
  } catch {
    return { status: response.status, headers: response.headers, data: { raw: text } };
  }
}
