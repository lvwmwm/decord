// Module ID: 9055
// Function ID: 9056
// Name: nitroFetch
// Dependencies: [9056, 9057, 9076, 9077, 9074, 9059, 9063, 9058]

// Module 9055 (nitroFetch)
import _mod9057 from "module_9057" /* 9057 */;
import NitroRequest from "NitroRequest" /* 9058 */;
import NitroHeaders from "NitroHeaders" /* 9059 */;
import _mod9063 from "module_9063" /* 9063 */;
import _mod9074 from "module_9074" /* 9074 */;
import prefetch from "prefetch" /* 9076 */;
import nitroFetchOnWorklet from "nitroFetchOnWorklet" /* 9077 */;
import module_9056 from "module_9056" /* 9056 */;

const prefetch_export = prefetch.prefetch;
const nitroFetchOnWorklet_export = nitroFetchOnWorklet.nitroFetchOnWorklet;
const NitroHeaders_export = NitroHeaders.NitroHeaders;

export const nitroFetch = _mod9057.nitroFetch;
export { prefetch_export as prefetch };
export const prefetchOnAppStart = prefetch.prefetchOnAppStart;
export const removeFromAutoPrefetch = prefetch.removeFromAutoPrefetch;
export const removeAllFromAutoprefetch = prefetch.removeAllFromAutoprefetch;
export const __readAutoPrefetchQueue = prefetch.__readAutoPrefetchQueue;
export { nitroFetchOnWorklet_export as nitroFetchOnWorklet };
export const buildNitroRequestPure = _mod9074.buildNitroRequestPure;
export { NitroHeaders_export as NitroHeaders };
export const NitroResponse = _mod9063.NitroResponse;
export const NitroRequestClass = NitroRequest.NitroRequest;
