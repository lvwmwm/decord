// Module ID: 9252
// Function ID: 9253
// Name: nitroFetch
// Dependencies: [9253, 9254, 9273, 9274, 9271, 9256, 9260, 9255]

// Module 9252 (nitroFetch)
import _mod9254 from "module_9254" /* 9254 */;
import NitroRequest from "NitroRequest" /* 9255 */;
import NitroHeaders from "NitroHeaders" /* 9256 */;
import _mod9260 from "module_9260" /* 9260 */;
import _mod9271 from "module_9271" /* 9271 */;
import prefetch from "prefetch" /* 9273 */;
import nitroFetchOnWorklet from "nitroFetchOnWorklet" /* 9274 */;
import module_9253 from "module_9253" /* 9253 */;

const prefetch_export = prefetch.prefetch;
const nitroFetchOnWorklet_export = nitroFetchOnWorklet.nitroFetchOnWorklet;
const NitroHeaders_export = NitroHeaders.NitroHeaders;

export const nitroFetch = _mod9254.nitroFetch;
export { prefetch_export as prefetch };
export const prefetchOnAppStart = prefetch.prefetchOnAppStart;
export const removeFromAutoPrefetch = prefetch.removeFromAutoPrefetch;
export const removeAllFromAutoprefetch = prefetch.removeAllFromAutoprefetch;
export const __readAutoPrefetchQueue = prefetch.__readAutoPrefetchQueue;
export { nitroFetchOnWorklet_export as nitroFetchOnWorklet };
export const buildNitroRequestPure = _mod9271.buildNitroRequestPure;
export { NitroHeaders_export as NitroHeaders };
export const NitroResponse = _mod9260.NitroResponse;
export const NitroRequestClass = NitroRequest.NitroRequest;
