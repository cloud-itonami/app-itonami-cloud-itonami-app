import { createClient, type Client } from "@osdk/client";
import { LocalFoundryV2Engine } from "./local-foundry-v2";

export const ITONAMI_ONTOLOGY_RID = "ri.ontology.main.ontology.itonami-cloud-itonami-app";
export const ITONAMI_LOOPBACK_ORIGIN = "http://127.0.0.1:8788";

export interface ItonamiOsdkBundle {
  client: Client;
  engine: LocalFoundryV2Engine;
  ontologyRid: string;
}

export function createItonamiOsdkBundle(): ItonamiOsdkBundle {
  const engine = new LocalFoundryV2Engine();
  const client = createClient(
    ITONAMI_LOOPBACK_ORIGIN,
    ITONAMI_ONTOLOGY_RID,
    async () => "awai-device-local-token",
    undefined,
    engine.createFetch(),
  );
  return {
    client,
    engine,
    ontologyRid: ITONAMI_ONTOLOGY_RID,
  };
}
