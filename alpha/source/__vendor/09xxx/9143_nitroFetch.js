// Module ID: 9143
// Function ID: 9144
// Name: nitroFetch
// Dependencies: [9144, 9145, 9164, 9165, 9162, 9147, 9151, 9146]

// Module 9143 (nitroFetch)
import _mod9145 from "module_9145" /* 9145 */;
import NitroRequest from "NitroRequest" /* 9146 */;
import NitroHeaders from "NitroHeaders" /* 9147 */;
import _mod9151 from "module_9151" /* 9151 */;
import _mod9162 from "module_9162" /* 9162 */;
import prefetch from "prefetch" /* 9164 */;
import nitroFetchOnWorklet from "nitroFetchOnWorklet" /* 9165 */;
import module_9144 from "module_9144" /* 9144 */;

const prefetch_export = prefetch.prefetch;
const nitroFetchOnWorklet_export = nitroFetchOnWorklet.nitroFetchOnWorklet;
const NitroHeaders_export = NitroHeaders.NitroHeaders;

export const nitroFetch = _mod9145.nitroFetch;
export { prefetch_export as prefetch };
export const prefetchOnAppStart = prefetch.prefetchOnAppStart;
export const removeFromAutoPrefetch = prefetch.removeFromAutoPrefetch;
export const removeAllFromAutoprefetch = prefetch.removeAllFromAutoprefetch;
export const __readAutoPrefetchQueue = prefetch.__readAutoPrefetchQueue;
export { nitroFetchOnWorklet_export as nitroFetchOnWorklet };
export const buildNitroRequestPure = _mod9162.buildNitroRequestPure;
export { NitroHeaders_export as NitroHeaders };
export const NitroResponse = _mod9151.NitroResponse;
export const NitroRequestClass = NitroRequest.NitroRequest;
