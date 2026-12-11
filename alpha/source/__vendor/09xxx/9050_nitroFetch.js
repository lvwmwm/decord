// Module ID: 9050
// Function ID: 9051
// Name: nitroFetch
// Dependencies: [9051, 9052, 9071, 9072, 9069, 9054, 9058, 9053]

// Module 9050 (nitroFetch)
import _mod9052 from "module_9052" /* 9052 */;
import NitroRequest from "NitroRequest" /* 9053 */;
import NitroHeaders from "NitroHeaders" /* 9054 */;
import _mod9058 from "module_9058" /* 9058 */;
import _mod9069 from "module_9069" /* 9069 */;
import prefetch from "prefetch" /* 9071 */;
import nitroFetchOnWorklet from "nitroFetchOnWorklet" /* 9072 */;
import module_9051 from "module_9051" /* 9051 */;

const prefetch_export = prefetch.prefetch;
const nitroFetchOnWorklet_export = nitroFetchOnWorklet.nitroFetchOnWorklet;
const NitroHeaders_export = NitroHeaders.NitroHeaders;

export const nitroFetch = _mod9052.nitroFetch;
export { prefetch_export as prefetch };
export const prefetchOnAppStart = prefetch.prefetchOnAppStart;
export const removeFromAutoPrefetch = prefetch.removeFromAutoPrefetch;
export const removeAllFromAutoprefetch = prefetch.removeAllFromAutoprefetch;
export const __readAutoPrefetchQueue = prefetch.__readAutoPrefetchQueue;
export { nitroFetchOnWorklet_export as nitroFetchOnWorklet };
export const buildNitroRequestPure = _mod9069.buildNitroRequestPure;
export { NitroHeaders_export as NitroHeaders };
export const NitroResponse = _mod9058.NitroResponse;
export const NitroRequestClass = NitroRequest.NitroRequest;
