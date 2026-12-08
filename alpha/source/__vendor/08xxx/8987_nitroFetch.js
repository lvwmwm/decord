// Module ID: 8987
// Function ID: 8988
// Name: nitroFetch
// Dependencies: [8988, 8989, 9008, 9009, 9006, 8991, 8995, 8990]

// Module 8987 (nitroFetch)
import _mod8989 from "module_8989" /* 8989 */;
import NitroRequest from "NitroRequest" /* 8990 */;
import NitroHeaders from "NitroHeaders" /* 8991 */;
import _mod8995 from "module_8995" /* 8995 */;
import _mod9006 from "module_9006" /* 9006 */;
import prefetch from "prefetch" /* 9008 */;
import nitroFetchOnWorklet from "nitroFetchOnWorklet" /* 9009 */;
import module_8988 from "module_8988" /* 8988 */;

const prefetch_export = prefetch.prefetch;
const nitroFetchOnWorklet_export = nitroFetchOnWorklet.nitroFetchOnWorklet;
const NitroHeaders_export = NitroHeaders.NitroHeaders;

export const nitroFetch = _mod8989.nitroFetch;
export { prefetch_export as prefetch };
export const prefetchOnAppStart = prefetch.prefetchOnAppStart;
export const removeFromAutoPrefetch = prefetch.removeFromAutoPrefetch;
export const removeAllFromAutoprefetch = prefetch.removeAllFromAutoprefetch;
export const __readAutoPrefetchQueue = prefetch.__readAutoPrefetchQueue;
export { nitroFetchOnWorklet_export as nitroFetchOnWorklet };
export const buildNitroRequestPure = _mod9006.buildNitroRequestPure;
export { NitroHeaders_export as NitroHeaders };
export const NitroResponse = _mod8995.NitroResponse;
export const NitroRequestClass = NitroRequest.NitroRequest;
