// Module ID: 9158
// Function ID: 9159
// Dependencies: [9159, 9163, 9167, 9162, 9182, 9175, 9184, 9173, 9174, 9185]

// Module 9158
import nitroFetch from "nitroFetch" /* 9159 */;
import NitroRequest from "NitroRequest" /* 9162 */;
import NitroHeaders from "NitroHeaders" /* 9163 */;
import _mod9167 from "module_9167" /* 9167 */;
import NetworkInspector from "NetworkInspector" /* 9173 */;
import generateCurl from "generateCurl" /* 9174 */;
import hybridObject from "hybridObject" /* 9175 */;
import NitroXMLHttpRequest from "NitroXMLHttpRequest" /* 9182 */;
import _mod9184 from "module_9184" /* 9184 */;
import _asyncToGenerator from "_asyncToGenerator" /* 9185 */;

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
export const Response = _mod9167.NitroResponse;
export const Request = NitroRequest.NitroRequest;
export const XMLHttpRequest = NitroXMLHttpRequest.NitroXMLHttpRequest;
export const NitroFetch = hybridObject.NitroFetch;
export const registerTokenRefresh = _mod9184.registerTokenRefresh;
export const clearTokenRefresh = _mod9184.clearTokenRefresh;
export const callRefreshEndpoint = _mod9184.callRefreshEndpoint;
export const getStoredTokenRefreshConfig = _mod9184.getStoredTokenRefreshConfig;
export const getNestedField = _mod9184.getNestedField;
export const applyTemplate = _mod9184.applyTemplate;
export { NetworkInspector_export as NetworkInspector };
export { generateCurl_export as generateCurl };
export const profileFetch = _asyncToGenerator.profileFetch;
