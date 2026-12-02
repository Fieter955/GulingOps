export type RawSearchParams = Record<string, string | string[] | undefined>;

export function pickParam(
  params: RawSearchParams,
  key: string
): string | undefined {
  const value = params[key];
  return typeof value === "string" ? value : undefined;
}
