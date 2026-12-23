// Module ID: 9247
// Function ID: 9248
// Name: nitroFetch
// Dependencies: [9248, 9249, 9268, 9269, 9266, 9251, 9255, 9250]

// Module 9247 (nitroFetch)
import _mod9249 from "module_9249" /* 9249 */;
import NitroRequest from "NitroRequest" /* 9250 */;
import NitroHeaders from "NitroHeaders" /* 9251 */;
import _mod9255 from "module_9255" /* 9255 */;
import _mod9266 from "module_9266" /* 9266 */;
import prefetch from "prefetch" /* 9268 */;
import nitroFetchOnWorklet from "nitroFetchOnWorklet" /* 9269 */;
import module_9248 from "module_9248" /* 9248 */;

const prefetch_export = prefetch.prefetch;
const nitroFetchOnWorklet_export = nitroFetchOnWorklet.nitroFetchOnWorklet;
const NitroHeaders_export = NitroHeaders.NitroHeaders;

export const nitroFetch = _mod9249.nitroFetch;
export { prefetch_export as prefetch };
export const prefetchOnAppStart = prefetch.prefetchOnAppStart;
export const removeFromAutoPrefetch = prefetch.removeFromAutoPrefetch;
export const removeAllFromAutoprefetch = prefetch.removeAllFromAutoprefetch;
export const __readAutoPrefetchQueue = prefetch.__readAutoPrefetchQueue;
export { nitroFetchOnWorklet_export as nitroFetchOnWorklet };
export const buildNitroRequestPure = _mod9266.buildNitroRequestPure;
export { NitroHeaders_export as NitroHeaders };
export const NitroResponse = _mod9255.NitroResponse;
export const NitroRequestClass = NitroRequest.NitroRequest;
