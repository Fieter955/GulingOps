import { getDummyComplainAnalytics } from "@/features/complain/dummy-chart-data";
import { jsonOk } from "@/lib/api";

export async function GET() {
  return jsonOk(getDummyComplainAnalytics());
}
