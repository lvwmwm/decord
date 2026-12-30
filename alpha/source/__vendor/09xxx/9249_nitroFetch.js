// Module ID: 9249
// Function ID: 9250
// Name: nitroFetch
// Dependencies: [9250, 9251, 9270, 9271, 9268, 9253, 9257, 9252]

// Module 9249 (nitroFetch)
import _mod9251 from "module_9251" /* 9251 */;
import NitroRequest from "NitroRequest" /* 9252 */;
import NitroHeaders from "NitroHeaders" /* 9253 */;
import _mod9257 from "module_9257" /* 9257 */;
import _mod9268 from "module_9268" /* 9268 */;
import prefetch from "prefetch" /* 9270 */;
import nitroFetchOnWorklet from "nitroFetchOnWorklet" /* 9271 */;
import module_9250 from "module_9250" /* 9250 */;

const prefetch_export = prefetch.prefetch;
const nitroFetchOnWorklet_export = nitroFetchOnWorklet.nitroFetchOnWorklet;
const NitroHeaders_export = NitroHeaders.NitroHeaders;

export const nitroFetch = _mod9251.nitroFetch;
export { prefetch_export as prefetch };
export const prefetchOnAppStart = prefetch.prefetchOnAppStart;
export const removeFromAutoPrefetch = prefetch.removeFromAutoPrefetch;
export const removeAllFromAutoprefetch = prefetch.removeAllFromAutoprefetch;
export const __readAutoPrefetchQueue = prefetch.__readAutoPrefetchQueue;
export { nitroFetchOnWorklet_export as nitroFetchOnWorklet };
export const buildNitroRequestPure = _mod9268.buildNitroRequestPure;
export { NitroHeaders_export as NitroHeaders };
export const NitroResponse = _mod9257.NitroResponse;
export const NitroRequestClass = NitroRequest.NitroRequest;
