import { NextResponse } from "next/server";
import { ZodSchema } from "zod";

export function jsonOk<T>(data: T, status = 200) {
  return NextResponse.json({ data }, { status });
}

export function jsonError(message: string, status = 400, details?: unknown) {
  return NextResponse.json({ error: message, details }, { status });
}

export function parsePositiveId(rawId: string): number | null {
  const parsed = Number(rawId);
  if (!Number.isInteger(parsed) || parsed <= 0) {
    return null;
  }
  return parsed;
}

export async function parseRequestBody<T>(
  request: Request,
  schema: ZodSchema<T>
): Promise<{ ok: true; data: T } | { ok: false; response: NextResponse }> {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return { ok: false, response: jsonError("Payload JSON tidak valid", 400) };
  }

  const parsed = schema.safeParse(rawBody);
  if (!parsed.success) {
    return {
      ok: false,
      response: jsonError("Validasi input gagal", 422, parsed.error.flatten()),
    };
  }

  return { ok: true, data: parsed.data };
}

export async function handleGetById<T>(
  rawId: string,
  fetcher: (id: number) => Promise<T | null>,
  notFoundMessage: string
) {
  const id = parsePositiveId(rawId);
  if (!id) {
    return jsonError("ID harus berupa bilangan bulat positif", 400);
  }

  try {
    const item = await fetcher(id);
    if (!item) {
      return jsonError(notFoundMessage, 404);
    }
    return jsonOk(item);
  } catch (error) {
    console.error("Gagal mengambil detail data:", error);
    return jsonError("Gagal mengambil data dari database", 500);
  }
}

export async function handlePostResource<TInput, TResult>(
  request: Request,
  schema: ZodSchema<TInput>,
  creator: (input: TInput) => Promise<TResult>
) {
  const parsed = await parseRequestBody(request, schema);
  if (!parsed.ok) {
    return parsed.response;
  }

  try {
    const created = await creator(parsed.data);
    return jsonOk(created, 201);
  } catch (error) {
    console.error("Gagal menyimpan data baru:", error);
    return jsonError("Gagal menyimpan data ke database", 500);
  }
}
