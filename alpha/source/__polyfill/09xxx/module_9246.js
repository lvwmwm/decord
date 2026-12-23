// Module ID: 9246
// Function ID: 9247
// Dependencies: [9247, 9251, 9255, 9250, 9270, 9263, 9272, 9261, 9262, 9273]

// Module 9246
import nitroFetch from "nitroFetch" /* 9247 */;
import NitroRequest from "NitroRequest" /* 9250 */;
import NitroHeaders from "NitroHeaders" /* 9251 */;
import _mod9255 from "module_9255" /* 9255 */;
import NetworkInspector from "NetworkInspector" /* 9261 */;
import generateCurl from "generateCurl" /* 9262 */;
import hybridObject from "hybridObject" /* 9263 */;
import NitroXMLHttpRequest from "NitroXMLHttpRequest" /* 9270 */;
import _mod9272 from "module_9272" /* 9272 */;
import _asyncToGenerator from "_asyncToGenerator" /* 9273 */;

const NetworkInspector_export = NetworkInspector.NetworkInspector;
const generateCurl_export = generateCurl.generateCurl;

export const fetch = nitroFetch.nitroFetch;
export const nitroFetchOnWorklet = nitroFetch.nitroFetchOnWorklet;
export const prefetch = nitroFetch.prefetch;
export const prefetchOnAppStart = nitroFetch.prefetchOnAppStart;
export const removeFromAutoPrefetch = nitroFetch.removeFromAutoPrefetch;
export const removeAllFromAutoprefetch = nitroFetch.removeAllFromAutoprefetch;
export const __readAutoPrefetchQueue = nitroFetch.__readAutoPrefetchQueue;
export const Headers = NitroHeaders.NitroHeaders;
export const Response = _mod9255.NitroResponse;
export const Request = NitroRequest.NitroRequest;
export const XMLHttpRequest = NitroXMLHttpRequest.NitroXMLHttpRequest;
export const NitroFetch = hybridObject.NitroFetch;
export const registerTokenRefresh = _mod9272.registerTokenRefresh;
export const clearTokenRefresh = _mod9272.clearTokenRefresh;
export const callRefreshEndpoint = _mod9272.callRefreshEndpoint;
export const getStoredTokenRefreshConfig = _mod9272.getStoredTokenRefreshConfig;
export const getNestedField = _mod9272.getNestedField;
export const applyTemplate = _mod9272.applyTemplate;
export { NetworkInspector_export as NetworkInspector };
export { generateCurl_export as generateCurl };
export const profileFetch = _asyncToGenerator.profileFetch;
