// Module ID: 9027
// Function ID: 9028
// Dependencies: [9028, 9032, 9036, 9031, 9051, 9044, 9053, 9042, 9043, 9054]

// Module 9027
import nitroFetch from "nitroFetch" /* 9028 */;
import NitroRequest from "NitroRequest" /* 9031 */;
import NitroHeaders from "NitroHeaders" /* 9032 */;
import _mod9036 from "module_9036" /* 9036 */;
import NetworkInspector from "NetworkInspector" /* 9042 */;
import generateCurl from "generateCurl" /* 9043 */;
import hybridObject from "hybridObject" /* 9044 */;
import NitroXMLHttpRequest from "NitroXMLHttpRequest" /* 9051 */;
import _mod9053 from "module_9053" /* 9053 */;
import _asyncToGenerator from "_asyncToGenerator" /* 9054 */;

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
export const Response = _mod9036.NitroResponse;
export const Request = NitroRequest.NitroRequest;
export const XMLHttpRequest = NitroXMLHttpRequest.NitroXMLHttpRequest;
export const NitroFetch = hybridObject.NitroFetch;
export const registerTokenRefresh = _mod9053.registerTokenRefresh;
export const clearTokenRefresh = _mod9053.clearTokenRefresh;
export const callRefreshEndpoint = _mod9053.callRefreshEndpoint;
export const getStoredTokenRefreshConfig = _mod9053.getStoredTokenRefreshConfig;
export const getNestedField = _mod9053.getNestedField;
export const applyTemplate = _mod9053.applyTemplate;
export { NetworkInspector_export as NetworkInspector };
export { generateCurl_export as generateCurl };
export const profileFetch = _asyncToGenerator.profileFetch;
