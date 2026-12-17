// Module ID: 9142
// Function ID: 9143
// Dependencies: [9143, 9147, 9151, 9146, 9166, 9159, 9168, 9157, 9158, 9169]

// Module 9142
import nitroFetch from "nitroFetch" /* 9143 */;
import NitroRequest from "NitroRequest" /* 9146 */;
import NitroHeaders from "NitroHeaders" /* 9147 */;
import _mod9151 from "module_9151" /* 9151 */;
import NetworkInspector from "NetworkInspector" /* 9157 */;
import generateCurl from "generateCurl" /* 9158 */;
import hybridObject from "hybridObject" /* 9159 */;
import NitroXMLHttpRequest from "NitroXMLHttpRequest" /* 9166 */;
import _mod9168 from "module_9168" /* 9168 */;
import _asyncToGenerator from "_asyncToGenerator" /* 9169 */;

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
export const Response = _mod9151.NitroResponse;
export const Request = NitroRequest.NitroRequest;
export const XMLHttpRequest = NitroXMLHttpRequest.NitroXMLHttpRequest;
export const NitroFetch = hybridObject.NitroFetch;
export const registerTokenRefresh = _mod9168.registerTokenRefresh;
export const clearTokenRefresh = _mod9168.clearTokenRefresh;
export const callRefreshEndpoint = _mod9168.callRefreshEndpoint;
export const getStoredTokenRefreshConfig = _mod9168.getStoredTokenRefreshConfig;
export const getNestedField = _mod9168.getNestedField;
export const applyTemplate = _mod9168.applyTemplate;
export { NetworkInspector_export as NetworkInspector };
export { generateCurl_export as generateCurl };
export const profileFetch = _asyncToGenerator.profileFetch;
