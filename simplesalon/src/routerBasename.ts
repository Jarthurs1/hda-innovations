export function routerBasename(baseUrl: string = import.meta.env.BASE_URL): string | undefined {
  if (!baseUrl || baseUrl === "/") {
    return undefined;
  }

  const trimmed = baseUrl.replace(/\/$/, "");
  return trimmed === "" ? undefined : trimmed;
}
