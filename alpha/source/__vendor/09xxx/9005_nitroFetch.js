// Module ID: 9005
// Function ID: 9006
// Name: nitroFetch
// Dependencies: [9006, 9007, 9026, 9027, 9024, 9009, 9013, 9008]

// Module 9005 (nitroFetch)
import _mod9007 from "module_9007" /* 9007 */;
import NitroRequest from "NitroRequest" /* 9008 */;
import NitroHeaders from "NitroHeaders" /* 9009 */;
import _mod9013 from "module_9013" /* 9013 */;
import _mod9024 from "module_9024" /* 9024 */;
import prefetch from "prefetch" /* 9026 */;
import nitroFetchOnWorklet from "nitroFetchOnWorklet" /* 9027 */;
import module_9006 from "module_9006" /* 9006 */;

const prefetch_export = prefetch.prefetch;
const nitroFetchOnWorklet_export = nitroFetchOnWorklet.nitroFetchOnWorklet;
const NitroHeaders_export = NitroHeaders.NitroHeaders;

export const nitroFetch = _mod9007.nitroFetch;
export { prefetch_export as prefetch };
export const prefetchOnAppStart = prefetch.prefetchOnAppStart;
export const removeFromAutoPrefetch = prefetch.removeFromAutoPrefetch;
export const removeAllFromAutoprefetch = prefetch.removeAllFromAutoprefetch;
export const __readAutoPrefetchQueue = prefetch.__readAutoPrefetchQueue;
export { nitroFetchOnWorklet_export as nitroFetchOnWorklet };
export const buildNitroRequestPure = _mod9024.buildNitroRequestPure;
export { NitroHeaders_export as NitroHeaders };
export const NitroResponse = _mod9013.NitroResponse;
export const NitroRequestClass = NitroRequest.NitroRequest;
