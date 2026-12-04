export const VIEW_LOOPBACK_ORIGIN = "http://127.0.0.1:8788";

export type ItonamiAppViewProps =
  | { readonly demo?: false; readonly endpoint?: string; readonly token: string }
  | { readonly demo: true; readonly endpoint: string; readonly token?: never };

export function resolveViewConnection(props: ItonamiAppViewProps) {
  const endpoint = new URL(props.endpoint ?? VIEW_LOOPBACK_ORIGIN);
  if (endpoint.href !== `${endpoint.origin}/` || endpoint.username || endpoint.password ||
      endpoint.protocol !== "http:" || endpoint.hostname !== "127.0.0.1") {
    throw new Error("OSDK_NON_LOOPBACK_REFUSED");
  }
  if (props.demo) {
    if (!endpoint.port || endpoint.port === "0" || endpoint.origin === VIEW_LOOPBACK_ORIGIN || props.token !== undefined) {
      throw new Error("OSDK_DEMO_ENDPOINT_REFUSED");
    }
    return { endpoint: endpoint.origin, token: "loopback-demo" };
  }
  if (endpoint.origin !== VIEW_LOOPBACK_ORIGIN) throw new Error("OSDK_PRODUCT_ENDPOINT_REFUSED");
  if (!props.token?.trim()) throw new Error("OSDK_PRODUCT_TOKEN_REQUIRED");
  return { endpoint: endpoint.origin, token: props.token };
}

export function createViewFetch(endpoint: string, transport: typeof fetch = fetch): typeof fetch {
  return (input, init) => {
    const url = new URL(input instanceof Request ? input.url : String(input));
    if (url.origin !== endpoint || url.username || url.password || url.hash) {
      throw new Error("OSDK_NON_LOOPBACK_REFUSED");
    }
    return transport(input, { ...init, credentials: "omit", redirect: "error" });
  };
}
