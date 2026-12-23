// Module ID: 9244
// Function ID: 9245
// Dependencies: [9245, 9249, 9253, 9248, 9268, 9261, 9270, 9259, 9260, 9271]

// Module 9244
import nitroFetch from "nitroFetch" /* 9245 */;
import NitroRequest from "NitroRequest" /* 9248 */;
import NitroHeaders from "NitroHeaders" /* 9249 */;
import _mod9253 from "module_9253" /* 9253 */;
import NetworkInspector from "NetworkInspector" /* 9259 */;
import generateCurl from "generateCurl" /* 9260 */;
import hybridObject from "hybridObject" /* 9261 */;
import NitroXMLHttpRequest from "NitroXMLHttpRequest" /* 9268 */;
import _mod9270 from "module_9270" /* 9270 */;
import _asyncToGenerator from "_asyncToGenerator" /* 9271 */;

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
export const Response = _mod9253.NitroResponse;
export const Request = NitroRequest.NitroRequest;
export const XMLHttpRequest = NitroXMLHttpRequest.NitroXMLHttpRequest;
export const NitroFetch = hybridObject.NitroFetch;
export const registerTokenRefresh = _mod9270.registerTokenRefresh;
export const clearTokenRefresh = _mod9270.clearTokenRefresh;
export const callRefreshEndpoint = _mod9270.callRefreshEndpoint;
export const getStoredTokenRefreshConfig = _mod9270.getStoredTokenRefreshConfig;
export const getNestedField = _mod9270.getNestedField;
export const applyTemplate = _mod9270.applyTemplate;
export { NetworkInspector_export as NetworkInspector };
export { generateCurl_export as generateCurl };
export const profileFetch = _asyncToGenerator.profileFetch;
