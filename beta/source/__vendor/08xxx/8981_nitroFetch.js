// Module ID: 8981
// Function ID: 8982
// Name: nitroFetch
// Dependencies: [8982, 8983, 9002, 9003, 9000, 8985, 8989, 8984]

// Module 8981 (nitroFetch)
import _mod8983 from "module_8983" /* 8983 */;
import NitroRequest from "NitroRequest" /* 8984 */;
import NitroHeaders from "NitroHeaders" /* 8985 */;
import _mod8989 from "module_8989" /* 8989 */;
import _mod9000 from "module_9000" /* 9000 */;
import prefetch from "prefetch" /* 9002 */;
import nitroFetchOnWorklet from "nitroFetchOnWorklet" /* 9003 */;
import module_8982 from "module_8982" /* 8982 */;

const prefetch_export = prefetch.prefetch;
const nitroFetchOnWorklet_export = nitroFetchOnWorklet.nitroFetchOnWorklet;
const NitroHeaders_export = NitroHeaders.NitroHeaders;

export const nitroFetch = _mod8983.nitroFetch;
export { prefetch_export as prefetch };
export const prefetchOnAppStart = prefetch.prefetchOnAppStart;
export const removeFromAutoPrefetch = prefetch.removeFromAutoPrefetch;
export const removeAllFromAutoprefetch = prefetch.removeAllFromAutoprefetch;
export const __readAutoPrefetchQueue = prefetch.__readAutoPrefetchQueue;
export { nitroFetchOnWorklet_export as nitroFetchOnWorklet };
export const buildNitroRequestPure = _mod9000.buildNitroRequestPure;
export { NitroHeaders_export as NitroHeaders };
export const NitroResponse = _mod8989.NitroResponse;
export const NitroRequestClass = NitroRequest.NitroRequest;
