// Module ID: 9245
// Function ID: 9246
// Name: nitroFetch
// Dependencies: [9246, 9247, 9266, 9267, 9264, 9249, 9253, 9248]

// Module 9245 (nitroFetch)
import _mod9247 from "module_9247" /* 9247 */;
import NitroRequest from "NitroRequest" /* 9248 */;
import NitroHeaders from "NitroHeaders" /* 9249 */;
import _mod9253 from "module_9253" /* 9253 */;
import _mod9264 from "module_9264" /* 9264 */;
import prefetch from "prefetch" /* 9266 */;
import nitroFetchOnWorklet from "nitroFetchOnWorklet" /* 9267 */;
import module_9246 from "module_9246" /* 9246 */;

const prefetch_export = prefetch.prefetch;
const nitroFetchOnWorklet_export = nitroFetchOnWorklet.nitroFetchOnWorklet;
const NitroHeaders_export = NitroHeaders.NitroHeaders;

export const nitroFetch = _mod9247.nitroFetch;
export { prefetch_export as prefetch };
export const prefetchOnAppStart = prefetch.prefetchOnAppStart;
export const removeFromAutoPrefetch = prefetch.removeFromAutoPrefetch;
export const removeAllFromAutoprefetch = prefetch.removeAllFromAutoprefetch;
export const __readAutoPrefetchQueue = prefetch.__readAutoPrefetchQueue;
export { nitroFetchOnWorklet_export as nitroFetchOnWorklet };
export const buildNitroRequestPure = _mod9264.buildNitroRequestPure;
export { NitroHeaders_export as NitroHeaders };
export const NitroResponse = _mod9253.NitroResponse;
export const NitroRequestClass = NitroRequest.NitroRequest;
