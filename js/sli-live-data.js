/* SLI public data transport.
 * All browser data requests stay on the SLI website origin. Published snapshots are
 * deployed with the site; repository and workflow endpoints are never called by visitors.
 */
(function(){
'use strict';
if(window.__sliLiveDataInstalled)return;
window.sliLiveDataTransport={transport:'same_origin_published_snapshot',latest_origin:location.origin,live_success:0,fallback_count:0,failures:0,last_event_utc:new Date().toISOString()};
window.__sliLiveDataInstalled=true;
})();
