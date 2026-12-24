// Module ID: 9251
// Function ID: 9252
// Name: nitroFetch
// Dependencies: [9252, 9253, 9272, 9273, 9270, 9255, 9259, 9254]

// Module 9251 (nitroFetch)
import _mod9253 from "module_9253" /* 9253 */;
import NitroRequest from "NitroRequest" /* 9254 */;
import NitroHeaders from "NitroHeaders" /* 9255 */;
import _mod9259 from "module_9259" /* 9259 */;
import _mod9270 from "module_9270" /* 9270 */;
import prefetch from "prefetch" /* 9272 */;
import nitroFetchOnWorklet from "nitroFetchOnWorklet" /* 9273 */;
import module_9252 from "module_9252" /* 9252 */;

const prefetch_export = prefetch.prefetch;
const nitroFetchOnWorklet_export = nitroFetchOnWorklet.nitroFetchOnWorklet;
const NitroHeaders_export = NitroHeaders.NitroHeaders;

export const nitroFetch = _mod9253.nitroFetch;
export { prefetch_export as prefetch };
export const prefetchOnAppStart = prefetch.prefetchOnAppStart;
export const removeFromAutoPrefetch = prefetch.removeFromAutoPrefetch;
export const removeAllFromAutoprefetch = prefetch.removeAllFromAutoprefetch;
export const __readAutoPrefetchQueue = prefetch.__readAutoPrefetchQueue;
export { nitroFetchOnWorklet_export as nitroFetchOnWorklet };
export const buildNitroRequestPure = _mod9270.buildNitroRequestPure;
export { NitroHeaders_export as NitroHeaders };
export const NitroResponse = _mod9259.NitroResponse;
export const NitroRequestClass = NitroRequest.NitroRequest;
