// Module ID: 9159
// Function ID: 9160
// Name: nitroFetch
// Dependencies: [9160, 9161, 9180, 9181, 9178, 9163, 9167, 9162]

// Module 9159 (nitroFetch)
import _mod9161 from "module_9161" /* 9161 */;
import NitroRequest from "NitroRequest" /* 9162 */;
import NitroHeaders from "NitroHeaders" /* 9163 */;
import _mod9167 from "module_9167" /* 9167 */;
import _mod9178 from "module_9178" /* 9178 */;
import prefetch from "prefetch" /* 9180 */;
import nitroFetchOnWorklet from "nitroFetchOnWorklet" /* 9181 */;
import module_9160 from "module_9160" /* 9160 */;

const prefetch_export = prefetch.prefetch;
const nitroFetchOnWorklet_export = nitroFetchOnWorklet.nitroFetchOnWorklet;
const NitroHeaders_export = NitroHeaders.NitroHeaders;

export const nitroFetch = _mod9161.nitroFetch;
export { prefetch_export as prefetch };
export const prefetchOnAppStart = prefetch.prefetchOnAppStart;
export const removeFromAutoPrefetch = prefetch.removeFromAutoPrefetch;
export const removeAllFromAutoprefetch = prefetch.removeAllFromAutoprefetch;
export const __readAutoPrefetchQueue = prefetch.__readAutoPrefetchQueue;
export { nitroFetchOnWorklet_export as nitroFetchOnWorklet };
export const buildNitroRequestPure = _mod9178.buildNitroRequestPure;
export { NitroHeaders_export as NitroHeaders };
export const NitroResponse = _mod9167.NitroResponse;
export const NitroRequestClass = NitroRequest.NitroRequest;
