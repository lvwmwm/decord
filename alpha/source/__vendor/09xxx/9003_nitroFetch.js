// Module ID: 9003
// Function ID: 9004
// Name: nitroFetch
// Dependencies: [9004, 9005, 9024, 9025, 9022, 9007, 9011, 9006]

// Module 9003 (nitroFetch)
import _mod9005 from "module_9005" /* 9005 */;
import NitroRequest from "NitroRequest" /* 9006 */;
import NitroHeaders from "NitroHeaders" /* 9007 */;
import _mod9011 from "module_9011" /* 9011 */;
import _mod9022 from "module_9022" /* 9022 */;
import prefetch from "prefetch" /* 9024 */;
import nitroFetchOnWorklet from "nitroFetchOnWorklet" /* 9025 */;
import module_9004 from "module_9004" /* 9004 */;

const prefetch_export = prefetch.prefetch;
const nitroFetchOnWorklet_export = nitroFetchOnWorklet.nitroFetchOnWorklet;
const NitroHeaders_export = NitroHeaders.NitroHeaders;

export const nitroFetch = _mod9005.nitroFetch;
export { prefetch_export as prefetch };
export const prefetchOnAppStart = prefetch.prefetchOnAppStart;
export const removeFromAutoPrefetch = prefetch.removeFromAutoPrefetch;
export const removeAllFromAutoprefetch = prefetch.removeAllFromAutoprefetch;
export const __readAutoPrefetchQueue = prefetch.__readAutoPrefetchQueue;
export { nitroFetchOnWorklet_export as nitroFetchOnWorklet };
export const buildNitroRequestPure = _mod9022.buildNitroRequestPure;
export { NitroHeaders_export as NitroHeaders };
export const NitroResponse = _mod9011.NitroResponse;
export const NitroRequestClass = NitroRequest.NitroRequest;
