export async function submitJsonPost<TResponse>(
  endpoint: string,
  payload: unknown
): Promise<{ ok: true; data: TResponse } | { ok: false; error: string }> {
  try {
    const response = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const body = (await response.json()) as {
      data?: TResponse;
      error?: string;
    };

    if (!response.ok || !body.data) {
      return {
        ok: false,
        error: body.error ?? "Terjadi kesalahan saat menyimpan data.",
      };
    }

    return { ok: true, data: body.data };
  } catch {
    return {
      ok: false,
      error: "Tidak dapat terhubung ke server.",
    };
  }
}
