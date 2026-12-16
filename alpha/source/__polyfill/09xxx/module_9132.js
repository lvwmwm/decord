// Module ID: 9132
// Function ID: 9133
// Dependencies: [9133, 9137, 9141, 9136, 9156, 9149, 9158, 9147, 9148, 9159]

// Module 9132
import nitroFetch from "nitroFetch" /* 9133 */;
import NitroRequest from "NitroRequest" /* 9136 */;
import NitroHeaders from "NitroHeaders" /* 9137 */;
import _mod9141 from "module_9141" /* 9141 */;
import NetworkInspector from "NetworkInspector" /* 9147 */;
import generateCurl from "generateCurl" /* 9148 */;
import hybridObject from "hybridObject" /* 9149 */;
import NitroXMLHttpRequest from "NitroXMLHttpRequest" /* 9156 */;
import _mod9158 from "module_9158" /* 9158 */;
import _asyncToGenerator from "_asyncToGenerator" /* 9159 */;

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
export const Response = _mod9141.NitroResponse;
export const Request = NitroRequest.NitroRequest;
export const XMLHttpRequest = NitroXMLHttpRequest.NitroXMLHttpRequest;
export const NitroFetch = hybridObject.NitroFetch;
export const registerTokenRefresh = _mod9158.registerTokenRefresh;
export const clearTokenRefresh = _mod9158.clearTokenRefresh;
export const callRefreshEndpoint = _mod9158.callRefreshEndpoint;
export const getStoredTokenRefreshConfig = _mod9158.getStoredTokenRefreshConfig;
export const getNestedField = _mod9158.getNestedField;
export const applyTemplate = _mod9158.applyTemplate;
export { NetworkInspector_export as NetworkInspector };
export { generateCurl_export as generateCurl };
export const profileFetch = _asyncToGenerator.profileFetch;
