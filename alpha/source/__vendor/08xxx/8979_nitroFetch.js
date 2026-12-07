// Module ID: 8979
// Function ID: 8980
// Name: nitroFetch
// Dependencies: [8980, 8981, 9000, 9001, 8998, 8983, 8987, 8982]

// Module 8979 (nitroFetch)
import _mod8981 from "module_8981" /* 8981 */;
import NitroRequest from "NitroRequest" /* 8982 */;
import NitroHeaders from "NitroHeaders" /* 8983 */;
import _mod8987 from "module_8987" /* 8987 */;
import _mod8998 from "module_8998" /* 8998 */;
import prefetch from "prefetch" /* 9000 */;
import nitroFetchOnWorklet from "nitroFetchOnWorklet" /* 9001 */;
import module_8980 from "module_8980" /* 8980 */;

const prefetch_export = prefetch.prefetch;
const nitroFetchOnWorklet_export = nitroFetchOnWorklet.nitroFetchOnWorklet;
const NitroHeaders_export = NitroHeaders.NitroHeaders;

export const nitroFetch = _mod8981.nitroFetch;
export { prefetch_export as prefetch };
export const prefetchOnAppStart = prefetch.prefetchOnAppStart;
export const removeFromAutoPrefetch = prefetch.removeFromAutoPrefetch;
export const removeAllFromAutoprefetch = prefetch.removeAllFromAutoprefetch;
export const __readAutoPrefetchQueue = prefetch.__readAutoPrefetchQueue;
export { nitroFetchOnWorklet_export as nitroFetchOnWorklet };
export const buildNitroRequestPure = _mod8998.buildNitroRequestPure;
export { NitroHeaders_export as NitroHeaders };
export const NitroResponse = _mod8987.NitroResponse;
export const NitroRequestClass = NitroRequest.NitroRequest;
