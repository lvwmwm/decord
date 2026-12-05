// Module ID: 8978
// Function ID: 8979
// Name: nitroFetch
// Dependencies: [8979, 8980, 8999, 9000, 8997, 8982, 8986, 8981]

// Module 8978 (nitroFetch)
import _mod8980 from "module_8980" /* 8980 */;
import NitroRequest from "NitroRequest" /* 8981 */;
import NitroHeaders from "NitroHeaders" /* 8982 */;
import _mod8986 from "module_8986" /* 8986 */;
import _mod8997 from "module_8997" /* 8997 */;
import prefetch from "prefetch" /* 8999 */;
import nitroFetchOnWorklet from "nitroFetchOnWorklet" /* 9000 */;
import module_8979 from "module_8979" /* 8979 */;

const prefetch_export = prefetch.prefetch;
const nitroFetchOnWorklet_export = nitroFetchOnWorklet.nitroFetchOnWorklet;
const NitroHeaders_export = NitroHeaders.NitroHeaders;

export const nitroFetch = _mod8980.nitroFetch;
export { prefetch_export as prefetch };
export const prefetchOnAppStart = prefetch.prefetchOnAppStart;
export const removeFromAutoPrefetch = prefetch.removeFromAutoPrefetch;
export const removeAllFromAutoprefetch = prefetch.removeAllFromAutoprefetch;
export const __readAutoPrefetchQueue = prefetch.__readAutoPrefetchQueue;
export { nitroFetchOnWorklet_export as nitroFetchOnWorklet };
export const buildNitroRequestPure = _mod8997.buildNitroRequestPure;
export { NitroHeaders_export as NitroHeaders };
export const NitroResponse = _mod8986.NitroResponse;
export const NitroRequestClass = NitroRequest.NitroRequest;
