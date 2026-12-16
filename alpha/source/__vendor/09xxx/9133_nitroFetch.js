// Module ID: 9133
// Function ID: 9134
// Name: nitroFetch
// Dependencies: [9134, 9135, 9154, 9155, 9152, 9137, 9141, 9136]

// Module 9133 (nitroFetch)
import _mod9135 from "module_9135" /* 9135 */;
import NitroRequest from "NitroRequest" /* 9136 */;
import NitroHeaders from "NitroHeaders" /* 9137 */;
import _mod9141 from "module_9141" /* 9141 */;
import _mod9152 from "module_9152" /* 9152 */;
import prefetch from "prefetch" /* 9154 */;
import nitroFetchOnWorklet from "nitroFetchOnWorklet" /* 9155 */;
import module_9134 from "module_9134" /* 9134 */;

const prefetch_export = prefetch.prefetch;
const nitroFetchOnWorklet_export = nitroFetchOnWorklet.nitroFetchOnWorklet;
const NitroHeaders_export = NitroHeaders.NitroHeaders;

export const nitroFetch = _mod9135.nitroFetch;
export { prefetch_export as prefetch };
export const prefetchOnAppStart = prefetch.prefetchOnAppStart;
export const removeFromAutoPrefetch = prefetch.removeFromAutoPrefetch;
export const removeAllFromAutoprefetch = prefetch.removeAllFromAutoprefetch;
export const __readAutoPrefetchQueue = prefetch.__readAutoPrefetchQueue;
export { nitroFetchOnWorklet_export as nitroFetchOnWorklet };
export const buildNitroRequestPure = _mod9152.buildNitroRequestPure;
export { NitroHeaders_export as NitroHeaders };
export const NitroResponse = _mod9141.NitroResponse;
export const NitroRequestClass = NitroRequest.NitroRequest;
