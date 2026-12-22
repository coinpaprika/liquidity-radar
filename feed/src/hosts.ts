// REST hosts to try in order. Paid keys work on api-pro; a free key gets a 403
// there and works on the public host, so the key goes with both.
export function restHosts(key?: string): [string, Record<string, string>][] {
  const headers: Record<string, string> = key
    ? { accept: "application/json", authorization: key }
    : { accept: "application/json" };
  const free: [string, Record<string, string>] = ["https://api.dexpaprika.com", headers];
  return key ? [["https://api-pro.dexpaprika.com", headers], free] : [free];
}
