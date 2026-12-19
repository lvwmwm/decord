// Module ID: 9130
// Function ID: 9131
// Dependencies: [9131, 9135, 9139, 9134, 9154, 9147, 9156, 9145, 9146, 9157]

// Module 9130
import nitroFetch from "nitroFetch" /* 9131 */;
import NitroRequest from "NitroRequest" /* 9134 */;
import NitroHeaders from "NitroHeaders" /* 9135 */;
import _mod9139 from "module_9139" /* 9139 */;
import NetworkInspector from "NetworkInspector" /* 9145 */;
import generateCurl from "generateCurl" /* 9146 */;
import hybridObject from "hybridObject" /* 9147 */;
import NitroXMLHttpRequest from "NitroXMLHttpRequest" /* 9154 */;
import _mod9156 from "module_9156" /* 9156 */;
import _asyncToGenerator from "_asyncToGenerator" /* 9157 */;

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
export const Response = _mod9139.NitroResponse;
export const Request = NitroRequest.NitroRequest;
export const XMLHttpRequest = NitroXMLHttpRequest.NitroXMLHttpRequest;
export const NitroFetch = hybridObject.NitroFetch;
export const registerTokenRefresh = _mod9156.registerTokenRefresh;
export const clearTokenRefresh = _mod9156.clearTokenRefresh;
export const callRefreshEndpoint = _mod9156.callRefreshEndpoint;
export const getStoredTokenRefreshConfig = _mod9156.getStoredTokenRefreshConfig;
export const getNestedField = _mod9156.getNestedField;
export const applyTemplate = _mod9156.applyTemplate;
export { NetworkInspector_export as NetworkInspector };
export { generateCurl_export as generateCurl };
export const profileFetch = _asyncToGenerator.profileFetch;
