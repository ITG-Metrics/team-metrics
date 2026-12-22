/* THE SWITCH for the team scorecards. One word per page:
     'polished' = the new styling (same look as the training course)
     'classic'  = the scorecard as it looked before
   To change a page for everyone: change its word below, commit, and refresh. Live within about 10 minutes. The data is the same either way.
   To look at one on this device only: add ?version=polished (or ?version=classic, or ?version=auto to stop) to the page address. */
window.SC_VERSION={dillon:'polished',jim:'polished'};
(function(){
var page=/jim/i.test(location.pathname)?'jim':'dillon',v=window.SC_VERSION[page];
try{var q=/[?&]version=(polished|classic|auto)\b/.exec(location.search);if(q)q[1]==='auto'?localStorage.removeItem('sc-version'):localStorage.setItem('sc-version',q[1]);v=localStorage.getItem('sc-version')||v}catch(e){}
if(v!=='polished')return;
document.documentElement.classList.add('pol');
/* full address on purpose: the Index site pastes this script inside its own copy of the page */
var base='https://itg-metrics.github.io/team-metrics/';
document.write('<link rel="stylesheet" href="'+base+'scorecard-polish.css?v=2"><script defer src="'+base+'scorecard-controls.js?v=1"><\/script><script defer src="'+base+'ribbon.js?v=1"><\/script>');
})();
