// Module ID: 9028
// Function ID: 9029
// Name: nitroFetch
// Dependencies: [9029, 9030, 9049, 9050, 9047, 9032, 9036, 9031]

// Module 9028 (nitroFetch)
import _mod9030 from "module_9030" /* 9030 */;
import NitroRequest from "NitroRequest" /* 9031 */;
import NitroHeaders from "NitroHeaders" /* 9032 */;
import _mod9036 from "module_9036" /* 9036 */;
import _mod9047 from "module_9047" /* 9047 */;
import prefetch from "prefetch" /* 9049 */;
import nitroFetchOnWorklet from "nitroFetchOnWorklet" /* 9050 */;
import module_9029 from "module_9029" /* 9029 */;

const prefetch_export = prefetch.prefetch;
const nitroFetchOnWorklet_export = nitroFetchOnWorklet.nitroFetchOnWorklet;
const NitroHeaders_export = NitroHeaders.NitroHeaders;

export const nitroFetch = _mod9030.nitroFetch;
export { prefetch_export as prefetch };
export const prefetchOnAppStart = prefetch.prefetchOnAppStart;
export const removeFromAutoPrefetch = prefetch.removeFromAutoPrefetch;
export const removeAllFromAutoprefetch = prefetch.removeAllFromAutoprefetch;
export const __readAutoPrefetchQueue = prefetch.__readAutoPrefetchQueue;
export { nitroFetchOnWorklet_export as nitroFetchOnWorklet };
export const buildNitroRequestPure = _mod9047.buildNitroRequestPure;
export { NitroHeaders_export as NitroHeaders };
export const NitroResponse = _mod9036.NitroResponse;
export const NitroRequestClass = NitroRequest.NitroRequest;
