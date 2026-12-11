// Module ID: 9039
// Function ID: 9040
// Name: nitroFetch
// Dependencies: [9040, 9041, 9060, 9061, 9058, 9043, 9047, 9042]

// Module 9039 (nitroFetch)
import _mod9041 from "module_9041" /* 9041 */;
import NitroRequest from "NitroRequest" /* 9042 */;
import NitroHeaders from "NitroHeaders" /* 9043 */;
import _mod9047 from "module_9047" /* 9047 */;
import _mod9058 from "module_9058" /* 9058 */;
import prefetch from "prefetch" /* 9060 */;
import nitroFetchOnWorklet from "nitroFetchOnWorklet" /* 9061 */;
import module_9040 from "module_9040" /* 9040 */;

const prefetch_export = prefetch.prefetch;
const nitroFetchOnWorklet_export = nitroFetchOnWorklet.nitroFetchOnWorklet;
const NitroHeaders_export = NitroHeaders.NitroHeaders;

export const nitroFetch = _mod9041.nitroFetch;
export { prefetch_export as prefetch };
export const prefetchOnAppStart = prefetch.prefetchOnAppStart;
export const removeFromAutoPrefetch = prefetch.removeFromAutoPrefetch;
export const removeAllFromAutoprefetch = prefetch.removeAllFromAutoprefetch;
export const __readAutoPrefetchQueue = prefetch.__readAutoPrefetchQueue;
export { nitroFetchOnWorklet_export as nitroFetchOnWorklet };
export const buildNitroRequestPure = _mod9058.buildNitroRequestPure;
export { NitroHeaders_export as NitroHeaders };
export const NitroResponse = _mod9047.NitroResponse;
export const NitroRequestClass = NitroRequest.NitroRequest;
