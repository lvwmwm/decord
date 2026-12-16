// Module ID: 9131
// Function ID: 9132
// Name: nitroFetch
// Dependencies: [9132, 9133, 9152, 9153, 9150, 9135, 9139, 9134]

// Module 9131 (nitroFetch)
import _mod9133 from "module_9133" /* 9133 */;
import NitroRequest from "NitroRequest" /* 9134 */;
import NitroHeaders from "NitroHeaders" /* 9135 */;
import _mod9139 from "module_9139" /* 9139 */;
import _mod9150 from "module_9150" /* 9150 */;
import prefetch from "prefetch" /* 9152 */;
import nitroFetchOnWorklet from "nitroFetchOnWorklet" /* 9153 */;
import module_9132 from "module_9132" /* 9132 */;

const prefetch_export = prefetch.prefetch;
const nitroFetchOnWorklet_export = nitroFetchOnWorklet.nitroFetchOnWorklet;
const NitroHeaders_export = NitroHeaders.NitroHeaders;

export const nitroFetch = _mod9133.nitroFetch;
export { prefetch_export as prefetch };
export const prefetchOnAppStart = prefetch.prefetchOnAppStart;
export const removeFromAutoPrefetch = prefetch.removeFromAutoPrefetch;
export const removeAllFromAutoprefetch = prefetch.removeAllFromAutoprefetch;
export const __readAutoPrefetchQueue = prefetch.__readAutoPrefetchQueue;
export { nitroFetchOnWorklet_export as nitroFetchOnWorklet };
export const buildNitroRequestPure = _mod9150.buildNitroRequestPure;
export { NitroHeaders_export as NitroHeaders };
export const NitroResponse = _mod9139.NitroResponse;
export const NitroRequestClass = NitroRequest.NitroRequest;
