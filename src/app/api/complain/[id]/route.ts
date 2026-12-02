import { getComplainById } from "@/features/complain/queries";
import { handleGetById } from "@/lib/api";

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(_request: Request, context: RouteContext) {
  const { id } = await context.params;
  return handleGetById(id, getComplainById, "Complain tidak ditemukan");
}
