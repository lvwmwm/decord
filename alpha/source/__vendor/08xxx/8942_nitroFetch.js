// Module ID: 8942
// Function ID: 8943
// Name: nitroFetch
// Dependencies: [8943, 8944, 8963, 8964, 8961, 8946, 8950, 8945]

// Module 8942 (nitroFetch)
import _mod8944 from "module_8944" /* 8944 */;
import NitroRequest from "NitroRequest" /* 8945 */;
import NitroHeaders from "NitroHeaders" /* 8946 */;
import _mod8950 from "module_8950" /* 8950 */;
import _mod8961 from "module_8961" /* 8961 */;
import prefetch from "prefetch" /* 8963 */;
import nitroFetchOnWorklet from "nitroFetchOnWorklet" /* 8964 */;
import module_8943 from "module_8943" /* 8943 */;

const prefetch_export = prefetch.prefetch;
const nitroFetchOnWorklet_export = nitroFetchOnWorklet.nitroFetchOnWorklet;
const NitroHeaders_export = NitroHeaders.NitroHeaders;

export const nitroFetch = _mod8944.nitroFetch;
export { prefetch_export as prefetch };
export const prefetchOnAppStart = prefetch.prefetchOnAppStart;
export const removeFromAutoPrefetch = prefetch.removeFromAutoPrefetch;
export const removeAllFromAutoprefetch = prefetch.removeAllFromAutoprefetch;
export const __readAutoPrefetchQueue = prefetch.__readAutoPrefetchQueue;
export { nitroFetchOnWorklet_export as nitroFetchOnWorklet };
export const buildNitroRequestPure = _mod8961.buildNitroRequestPure;
export { NitroHeaders_export as NitroHeaders };
export const NitroResponse = _mod8950.NitroResponse;
export const NitroRequestClass = NitroRequest.NitroRequest;
