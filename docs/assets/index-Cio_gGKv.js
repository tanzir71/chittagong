(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const gc={box:"M0 4h24v2h-24zM0 6h2v2h-2zM4 6h2v2h-2zM10 6h2v2h-2zM16 6h2v2h-2zM22 6h2v2h-2zM0 8h2v2h-2zM4 8h2v2h-2zM10 8h2v2h-2zM16 8h2v2h-2zM22 8h2v2h-2zM0 10h2v2h-2zM4 10h2v2h-2zM10 10h2v2h-2zM16 10h2v2h-2zM22 10h2v2h-2zM0 12h2v2h-2zM4 12h2v2h-2zM10 12h2v2h-2zM16 12h2v2h-2zM22 12h2v2h-2zM0 14h2v2h-2zM4 14h2v2h-2zM10 14h2v2h-2zM16 14h2v2h-2zM22 14h2v2h-2zM0 16h24v2h-24z",tide:"M10 0h4v2h-4zM8 2h8v2h-8zM6 4h4v2h-4zM14 4h4v2h-4zM4 6h4v2h-4zM16 6h4v2h-4zM10 8h4v2h-4zM10 10h4v2h-4zM2 14h6v2h-6zM16 14h6v2h-6zM0 16h2v2h-2zM8 16h2v2h-2zM14 16h2v2h-2zM22 16h2v2h-2zM2 20h6v2h-6zM16 20h6v2h-6zM0 22h2v2h-2zM8 22h2v2h-2zM14 22h2v2h-2zM22 22h2v2h-2z",pass:"M0 2h24v2h-24zM0 4h2v2h-2zM22 4h2v2h-2zM0 6h2v2h-2zM4 6h6v2h-6zM22 6h2v2h-2zM0 8h2v2h-2zM4 8h6v2h-6zM12 8h8v2h-8zM22 8h2v2h-2zM0 10h2v2h-2zM4 10h6v2h-6zM22 10h2v2h-2zM0 12h2v2h-2zM12 12h6v2h-6zM22 12h2v2h-2zM0 14h2v2h-2zM22 14h2v2h-2zM0 16h2v2h-2zM4 16h4v2h-4zM10 16h4v2h-4zM16 16h4v2h-4zM22 16h2v2h-2zM0 18h2v2h-2zM4 18h4v2h-4zM10 18h4v2h-4zM16 18h4v2h-4zM22 18h2v2h-2zM0 20h24v2h-24z",tea:"M4 0h2v2h-2zM10 0h2v2h-2zM2 2h2v2h-2zM8 2h2v2h-2zM4 4h2v2h-2zM10 4h2v2h-2zM0 8h18v2h-18zM0 10h2v2h-2zM16 10h6v2h-6zM0 12h2v2h-2zM16 12h2v2h-2zM20 12h2v2h-2zM0 14h2v2h-2zM16 14h6v2h-6zM2 16h2v2h-2zM14 16h2v2h-2zM4 18h10v2h-10zM0 20h24v2h-24z",radio:"M16 0h2v2h-2zM16 2h2v2h-2zM16 4h2v2h-2zM4 6h14v2h-14zM4 8h2v2h-2zM16 8h2v2h-2zM4 10h2v2h-2zM8 10h6v2h-6zM16 10h2v2h-2zM4 12h2v2h-2zM8 12h6v2h-6zM16 12h2v2h-2zM4 14h2v2h-2zM16 14h2v2h-2zM4 16h2v2h-2zM8 16h2v2h-2zM12 16h2v2h-2zM16 16h2v2h-2zM4 18h2v2h-2zM16 18h2v2h-2zM4 20h14v2h-14z",ticket:"M0 4h24v2h-24zM0 6h2v2h-2zM10 6h2v2h-2zM22 6h2v2h-2zM0 8h2v2h-2zM10 8h2v2h-2zM22 8h2v2h-2zM20 10h2v2h-2zM20 12h2v2h-2zM0 14h2v2h-2zM10 14h2v2h-2zM22 14h2v2h-2zM0 16h2v2h-2zM10 16h2v2h-2zM22 16h2v2h-2zM0 18h24v2h-24z",hook:"M14 0h4v2h-4zM12 2h4v2h-4zM12 4h4v2h-4zM12 6h4v2h-4zM12 8h4v2h-4zM12 10h4v2h-4zM2 12h4v2h-4zM12 12h4v2h-4zM2 14h4v2h-4zM12 14h4v2h-4zM2 16h6v2h-6zM10 16h6v2h-6zM4 18h10v2h-10zM6 20h6v2h-6z",truck:"M0 2h12v2h-12zM0 4h12v2h-12zM0 6h12v2h-12zM14 6h6v2h-6zM0 8h12v2h-12zM14 8h2v2h-2zM20 8h2v2h-2zM0 10h12v2h-12zM14 10h2v2h-2zM20 10h4v2h-4zM0 12h12v2h-12zM14 12h10v2h-10zM0 14h24v2h-24zM0 16h24v2h-24zM2 18h4v2h-4zM14 18h4v2h-4zM20 18h2v2h-2zM2 20h4v2h-4zM14 20h4v2h-4z",boot:"M4 0h10v2h-10zM4 2h2v2h-2zM12 2h2v2h-2zM4 4h10v2h-10zM4 6h8v2h-8zM4 8h8v2h-8zM4 10h8v2h-8zM4 12h10v2h-10zM4 14h16v2h-16zM4 16h20v2h-20zM4 18h20v2h-20zM4 20h4v2h-4zM10 20h6v2h-6zM18 20h6v2h-6z",lamp:"M8 0h8v2h-8zM6 2h2v2h-2zM16 2h2v2h-2zM6 4h12v2h-12zM8 6h8v2h-8zM6 8h12v2h-12zM6 10h2v2h-2zM10 10h4v2h-4zM16 10h2v2h-2zM6 12h2v2h-2zM10 12h4v2h-4zM16 12h2v2h-2zM6 14h2v2h-2zM10 14h4v2h-4zM16 14h2v2h-2zM6 16h12v2h-12zM4 18h16v2h-16zM4 20h16v2h-16z",whistle:"M14 2h2v2h-2zM20 2h2v2h-2zM16 4h4v2h-4zM2 6h18v2h-18zM0 8h20v2h-20zM0 10h6v2h-6zM16 10h4v2h-4zM0 12h4v2h-4zM8 12h6v2h-6zM16 12h4v2h-4zM0 14h4v2h-4zM6 14h4v2h-4zM12 14h2v2h-2zM16 14h4v2h-4zM0 16h4v2h-4zM8 16h6v2h-6zM16 16h4v2h-4zM2 18h4v2h-4zM14 18h4v2h-4zM4 20h12v2h-12z",timer:"M8 0h8v2h-8zM10 2h4v2h-4zM6 4h12v2h-12zM4 6h4v2h-4zM16 6h4v2h-4zM2 8h4v2h-4zM10 8h2v2h-2zM18 8h4v2h-4zM2 10h2v2h-2zM10 10h2v2h-2zM20 10h2v2h-2zM2 12h2v2h-2zM10 12h2v2h-2zM20 12h2v2h-2zM2 14h2v2h-2zM10 14h8v2h-8zM20 14h2v2h-2zM2 16h2v2h-2zM20 16h2v2h-2zM2 18h4v2h-4zM18 18h4v2h-4zM4 20h4v2h-4zM16 20h4v2h-4zM6 22h12v2h-12z",person:"M8 0h8v2h-8zM8 2h8v2h-8zM8 4h8v2h-8zM10 6h4v2h-4zM4 8h16v2h-16zM4 10h16v2h-16zM4 12h2v2h-2zM8 12h8v2h-8zM18 12h2v2h-2zM8 14h8v2h-8zM8 16h8v2h-8zM8 18h2v2h-2zM14 18h2v2h-2zM8 20h2v2h-2zM14 20h2v2h-2zM6 22h4v2h-4zM14 22h4v2h-4z",tools:"M9 22H7v-2h2v2Zm12-6h2v6h-6v-6h2v-6h2v6Zm-2 2v2h2v-2h-2ZM7 20H5v-8h2v8Zm4 0H9v-8h2v8Zm-6-8H3v-2h2v2Zm8 0h-2v-2h2v2ZM3 10H1V4h2v6Zm12 0h-2V4h2v6Zm4 0h-2V4h2v6Zm4 0h-2V4h2v6ZM7 6h2V2h4v2h-2v4H5V4H3V2h4v4Zm14-2h-2V2h2v2Z",ship:"M14 8h2v2h-2zm4 8h2v2h-2zM8 4h2v4H8zM6 6h8v2H6zm-4 4h20v2H2zm18 2h2v4h-2zM2 12h2v6H2zm4-4h2v2H6zM0 16h4v2H0zm4 2h4v2H4zm4-2h4v2H8zm4 2h4v2h-4zm4-2h4v2h-4zm4 2h4v2h-4z",map:"M4 20h2v2H2V6h2v14Zm12 0h2v2h-4v-2h-2v-2h2V8h-2V6h4v14Zm-8 0H6v-2h2v2Zm12 0h-2v-2h2v2ZM10 4h2v2h-2v10h2v2H8V4H6V2h4v2Zm12 14h-2V4h-2V2h4v16ZM6 6H4V4h2v2Zm12 0h-2V4h2v2Z",anchor:"M10 2h4v2h-4zm0 6h4v2h-4zM8 4h2v4H8zm6 0h2v4h-2zM11 9h2v12h-2zM5 20h14v2H5zm-2-8h2v8H3zm16 0h2v8h-2zM5 12h2v2H5zm12 0h2v2h-2z",human:"M10 2h4v4h-4zM3 7h18v2H3zm6 2h2v7H9zm4 0h2v7h-2zm-4 7h2v6H9zm4 0h2v6h-2zm-2-2h2v2h-2z",clock:"M6 2h12v2H6zM2 6h2v12H2zm18 0h2v12h-2zm-2-2h2v2h-2zM4 4h2v2H4zm2 18h12v-2H6zm12-2h2v-2h-2zM4 20h2v-2H4zm7-14h2v7h-2zm2 7h2v2h-2zm2 2h2v2h-2z",coins:"M6 2h6v2H6zM4 4h2v2H4zm8 0h2v2h-2zm-8 8h2v2H4zm8 0h2v2h-2zm-6 2h6v2H6zM2 6h2v6H2zm12 0h2v6h-2zM14 8h4v2h-4zm-4 10h2v2h-2zm8-8h2v2h-2zm-6 10h2v2h-2zm6-2h2v2h-2zM12 20h6v2h-6zm-4-6h2v4H8zm12-2h2v6h-2zM7 6h4v2H7zM9 6h2v6H9zm6 8h2v4h-2zm-1-2h3v2h-3z",play:"M15 11h-2V9h2zm0 4h-2v-2h2zm-2 2h-2v-2h2zm0-8h-2V7h2zm-2-2H9V5h2zM9 21H7V3h2zm6-8h2v-2h-2zm-6 4h2v2H9z",pause:"M10 20H4V4h6v16Zm8-16v16h-6V4h6Zm-4 2v12h2V6h-2ZM6 18h2V6H6v12Z",flag:"M4 2h2v20H4zM4 4h16v2H4zm12 2h2v2h-2zm-2 2h2v2h-2zm2 2h2v2h-2zM4 12h16v2H4z",sun:"M13 22h-2v-3h2v3Zm-6-3H5v-2h2v2Zm12 0h-2v-2h2v2Zm-4-2H9v-2h6v2Zm-6-2H7V9h2v6Zm8 0h-2V9h2v6ZM5 13H2v-2h3v2Zm17 0h-3v-2h3v2Zm-7-4H9V7h6v2ZM7 7H5V5h2v2Zm12 0h-2V5h2v2Zm-6-2h-2V2h2v3Z",cloud:"M22 10h-4v2h4v-2Zm2 2h-2v6h2v-6Zm-2 6H2v2h20v-2ZM2 12H0v6h2v-6Zm2-2H2v2h2v-2Zm4-2H4v2h4V8Zm8-4h-6v2h6V4Zm-6 2H8v2h2V6Zm0 4H8v2h2v-2Zm8-4h-2v2h2V6ZM20 8h-2v4h2V8Zm-2 4h-2v2h2v-2Z",wind:"M2 7h10v2H2zm10-4h2v4h-2zM7 1h5v2H7zM2 11h18v2H2zm18-4h2v4h-2zm-4-2h4v2h-4zM2 17h12v-2H2zm12 2h2v-2h-2zm-5 2h5v-2H9z",moon:"M18 22H8v-2h10v2ZM8 20H6v-2h2v2Zm12 0h-2v-2h2v2ZM6 18H4v-2h2v2Zm16 0h-2v-4h-2v-2h2v-2h2v8ZM4 16H2V6h2v10Zm14 0h-6v-2h6v2Zm-6-2h-2v-2h2v2Zm-2-2H8V6h2v6ZM6 6H4V4h2v2Zm8-2h-2v2h-2V4H6V2h8v2Z",heart:"M13 22h-2v-2h2v2Zm-2-2H9v-2h2v2Zm4 0h-2v-2h2v2Zm-6-2H7v-2h2v2Zm8 0h-2v-2h2v2ZM7 16H5v-2h2v2Zm12 0h-2v-2h2v2ZM5 14H3v-2h2v2Zm16 0h-2v-2h2v2ZM3 12H1V6h2v6Zm20 0h-2V6h2v6ZM13 8h-2V6h2v2ZM5 6H3V4h2v2Zm6 0H9V4h2v2Zm4 0h-2V4h2v2Zm6 0h-2V4h2v2ZM9 4H5V2h4v2Zm10 0h-4V2h4v2Z",share:"M20 22H4V20H20V22ZM4 20H2V14H4V20ZM22 20H20V14H22V20ZM13 4H15V6H17V8H13V18H11V8H7V6H9V4H11V2H13V4ZM9 14H4V12H9V14ZM20 14H15V12H20V14Z",reload:"M16 4h2v6h-2zm-2-2h2v2h-2zm0 2h2v8h-2zM4 8H2v5h2zM4 6h16v2H4zm4 14H6v-6h2zm2 2H8v-2h2zm0-2H8v-8h2zm10-4h2v-5h-2zM20 18H4v-2h16z",save:"M20 22H4V20H6V14H8V20H16V14H18V20H20V22ZM4 20H2V4H4V20ZM22 20H20V6H22V20ZM16 14H8V12H16V14ZM12 10H6V6H12V10ZM20 6H18V4H20V6ZM18 4H4V2H18V4Z",volume:"M13 22h-2v-2H9v-2h2V6H9V4h2V2h2v20Zm-4-4H7v-2h2v2Zm10 0h-4v-2h4v2ZM7 10H5v4h2v2H3V8h4v2Zm14 6h-2V8h2v8Zm-4-2h-2v-4h2v4ZM9 8H7V6h2v2Zm10 0h-4V6h4v2Z",check:"M10 18H8v-2h2v2Zm-2-2H6v-2h2v2Zm4-2v2h-2v-2h2Zm-6 0H4v-2h2v2Zm8 0h-2v-2h2v2Zm2-2h-2v-2h2v2Zm2-2h-2V8h2v2Zm2-2h-2V6h2v2Z",close:"M7 19H5V17H7V19ZM19 19H17V17H19V19ZM9 15V17H7V15H9ZM17 17H15V15H17V17ZM11 15H9V13H11V15ZM15 15H13V13H15V15ZM13 13H11V11H13V13ZM11 11H9V9H11V11ZM15 11H13V9H15V11ZM9 9H7V7H9V9ZM17 9H15V7H17V9ZM7 7H5V5H7V7ZM19 7H17V5H19V7Z",target:"M5 1h14v2H5zM3 3h2v2H3zm0 16h2v2H3zm16 0h2v2h-2zm0-16h2v2h-2zm2 2h2v14h-2zM5 21h14v2H5zM1 5h2v14H1zm8 0h6v2H9zM5 9h2v6H5zm4 8h6v2H9zm8-8h2v6h-2zm-6 0h2v2h-2zM7 7h2v2H7zm0 8h2v2H7zm8 0h2v2h-2zm0-8h2v2h-2zm-6 4h2v2H9zm2 2h2v2h-2zm2-2h2v2h-2z",users:"M5 2h6v2H5zm10 0h4v2h-4zM5 10h6v2H5zm10 0h4v2h-4zm4-6h2v6h-2zm-8 0h2v6h-2zM3 4h2v6H3zM0 18h2v4H0zm14 0h2v4h-2zm8 0h2v4h-2zM4 14h8v2H4zm12 0h4v2h-4zM2 16h2v2H2zm10 0h2v2h-2zm8 0h2v2h-2z",pin:"M7 2h10v2H7zM5 4h2v2H5zm14 0h-2v2h2zM7 17h2v2H7zm2 2h2v2H9zm6-2h2v2h-2zm-2 2h2v2h-2zm-2 2h2v2h-2zm-6-7h2v3H5zm12 0h2v3h-2zM3 6h2v8H3zm18 0h-2v8h2zM10 6h4v2h-4zM8 8h2v4H8zm2 4h4v2h-4zm4-4h2v4h-2z",up:"M11 20h2V4h-2zm2-12h2V6h-2zm2 2h2V8h-2zm2 2h2v-2h-2zm-6-4H9V6h2zM15 10H7V8h8zm2 2H5v-2h12z",right:"M16 13v-2h-2v2h2Zm-2-2V9h-2v2h2Zm0 4v-2h-2v2h2Zm-2-6V7h-2v2h2Zm0 8v-2h-2v2h2ZM10 7V5H8v2h2Zm0 12v-2H8v2h2Z",left:"M8 13v-2h2v2H8Zm2-2V9h2v2h-2Zm0 4v-2h2v2h-2Zm2-6V7h2v2h-2Zm0 8v-2h2v2h-2Zm2-10V5h2v2h-2Zm0 12v-2h2v2h-2Z",warn:"M2 10h2v2H2zm0 4h2v-2H2zm20-4h-2v2h2zm0 4h-2v-2h2zM4 8h2v2H4zm0 8h2v-2H4zm16-8h-2v2h2zm0 8h-2v-2h2zM6 6h2v2H6zm0 12h2v-2H6zM18 6h-2v2h2zm0 12h-2v-2h2zM8 4h2v2H8zm0 16h2v-2H8zm8-16h-2v2h2zm0 16h-2v-2h2zM10 2h2v2h-2zm0 20h2v-2h-2zm4-20h-2v2h2zm0 20h-2v-2h2zm-3-5h2v-2h-2zm0-4h2V7h-2z",zap:"M4 13h8v6h2v2h-2v2h-2v-8H2v-4h2v2Zm12 6h-2v-2h2v2Zm2-2h-2v-2h2v2Zm2-2h-2v-2h2v2Zm-6-6h8v4h-2v-2h-8V5h-2V3h2V1h2v8Zm-8 2H4V9h2v2Zm2-2H6V7h2v2Zm2-2H8V5h2v2Z",home:"M4 20h16v2H4zm16-10h2v10h-2zM2 10h2v10H2zm2-2h2v2H4zm2-2h2v2H6zm2-2h2v2H8zm2-2h4v2h-4zm4 2h2v2h-2zm2 2h2v2h-2zm2 2h2v2h-2zM8 14h2v6H8zm2-2h4v2h-4zm4 2h2v6h-2z",download:"M21 15v4h-2v-4zm-2 4v2H5v-2zM5 15v4H3v-4zm8-12v14h-2V3zM7 11v2h10v-2zm2 2v2h2v-2zm4 0v2h2v-2zM15 11v2h2v-2z",upload:"M19 21H5v-2h14v2ZM5 19H3v-4h2v4Zm16 0h-2v-4h2v4ZM13 5h2v2h2v2h-4v8h-2V9H7V7h2V5h2V3h2v2Z",lock:"M5 8h14v2H5zm0 12h14v2H5zM3 10h2v10H3zm16 0h2v10h-2zM7 4h2v4H7zm2-2h6v2H9zm6 2h2v4h-2z",trophy:"M16 17H13V19H15V21H9V19H11V17H8V15H16V17ZM18 5H22V11H20V7H18V11H20V13H18V15H16V5H8V15H6V13H4V11H6V7H4V11H2V5H6V3H18V5Z",fuel:"M4 0h8v2h-8zM2 2h4v2h-4zM10 2h10v2h-10zM2 4h2v2h-2zM18 4h4v2h-4zM2 6h18v2h-18zM2 8h2v2h-2zM18 8h2v2h-2zM2 10h2v2h-2zM6 10h2v2h-2zM14 10h2v2h-2zM18 10h2v2h-2zM2 12h2v2h-2zM8 12h2v2h-2zM12 12h2v2h-2zM18 12h2v2h-2zM2 14h2v2h-2zM10 14h2v2h-2zM18 14h2v2h-2zM2 16h2v2h-2zM8 16h2v2h-2zM12 16h2v2h-2zM18 16h2v2h-2zM2 18h2v2h-2zM6 18h2v2h-2zM14 18h2v2h-2zM18 18h2v2h-2zM2 20h2v2h-2zM18 20h2v2h-2zM2 22h18v2h-18z",water:"M10 0h4v2h-4zM10 2h4v2h-4zM8 4h8v2h-8zM8 6h8v2h-8zM6 8h12v2h-12zM4 10h16v2h-16zM4 12h4v2h-4zM10 12h10v2h-10zM4 14h2v2h-2zM8 14h12v2h-12zM4 16h2v2h-2zM8 16h12v2h-12zM4 18h4v2h-4zM12 18h8v2h-8zM6 20h12v2h-12zM8 22h8v2h-8z",food:"M6 0h2v2h-2zM12 0h2v2h-2zM18 0h2v2h-2zM4 2h2v2h-2zM10 2h2v2h-2zM16 2h2v2h-2zM6 4h2v2h-2zM12 4h2v2h-2zM18 4h2v2h-2zM2 8h20v2h-20zM0 10h24v2h-24zM0 12h24v2h-24zM2 14h20v2h-20zM2 16h20v2h-20zM4 18h16v2h-16zM6 20h12v2h-12zM4 22h16v2h-16z",wave:"M4 2h4v2h-4zM16 2h4v2h-4zM2 4h2v2h-2zM8 4h2v2h-2zM14 4h2v2h-2zM20 4h2v2h-2zM0 6h2v2h-2zM10 6h4v2h-4zM22 6h2v2h-2zM4 10h4v2h-4zM16 10h4v2h-4zM2 12h2v2h-2zM8 12h2v2h-2zM14 12h2v2h-2zM20 12h2v2h-2zM0 14h2v2h-2zM10 14h4v2h-4zM22 14h2v2h-2zM4 18h4v2h-4zM16 18h4v2h-4zM2 20h2v2h-2zM8 20h2v2h-2zM14 20h2v2h-2zM20 20h2v2h-2zM0 22h2v2h-2zM10 22h4v2h-4zM22 22h2v2h-2z",rain:"M8 0h8v2h-8zM4 2h4v2h-4zM16 2h4v2h-4zM2 4h2v2h-2zM20 4h2v2h-2zM0 6h2v2h-2zM22 6h2v2h-2zM0 8h2v2h-2zM22 8h2v2h-2zM2 10h20v2h-20zM2 14h2v2h-2zM8 14h2v2h-2zM14 14h2v2h-2zM20 14h2v2h-2zM6 18h2v2h-2zM12 18h2v2h-2zM18 18h2v2h-2zM2 22h2v2h-2zM8 22h2v2h-2zM14 22h2v2h-2zM20 22h2v2h-2z",cyclone:"M12 0h8v2h-8zM6 2h6v2h-6zM4 4h2v2h-2zM10 4h8v2h-8zM2 6h2v2h-2zM8 6h2v2h-2zM18 6h2v2h-2zM2 8h2v2h-2zM6 8h2v2h-2zM12 8h4v2h-4zM20 8h2v2h-2zM2 10h2v2h-2zM6 10h2v2h-2zM10 10h8v2h-8zM20 10h2v2h-2zM2 12h2v2h-2zM6 12h2v2h-2zM10 12h8v2h-8zM20 12h2v2h-2zM2 14h2v2h-2zM8 14h2v2h-2zM14 14h2v2h-2zM20 14h2v2h-2zM4 16h2v2h-2zM14 16h2v2h-2zM18 16h2v2h-2zM6 18h8v2h-8zM18 18h2v2h-2zM12 20h6v2h-6zM4 22h8v2h-8z"},Rr=2,Se={ink:"#0E2A2E",raise:"#1B464A",paper:"#F1EDDD",shade:"#CFC7A6",teal:"#1E7A78",tealD:"#12504F",red:"#E2502F",redD:"#9C2F18",mustard:"#F0B32E",mustardD:"#B37A12",glint:"#FFDB80",mint:"#86C5AE",mintD:"#4F8F78",sky:"#58B0D0"},on=(i,e,t,n=0)=>{const s=t-i-n;return`M${i+2} ${i}H${e-i-2}V${i+1}H${e-i-1}V${i+2}H${e-i}V${s-2}H${e-i-1}V${s-1}H${e-i-2}V${s}H${i+2}V${s-1}H${i+1}V${s-2}H${i}V${i+2}H${i+1}V${i+1}H${i+2}Z`},Ws=(i,e,t)=>(n,s)=>[[on(0,n,s),Se.ink],[on(1,n,s),e],[on(1,n,s,2),i],...t?[[`M3 2H${n-3}V3H3Z`,t]]:[]],au={ink:(i,e)=>[[on(0,i,e),Se.ink],[on(1,i,e),Se.paper],[on(2,i,e),Se.ink]],slot:(i,e)=>[[on(0,i,e),Se.ink],[on(1,i,e),Se.raise]],paper:Ws(Se.paper,Se.shade),mustard:Ws(Se.mustard,Se.mustardD,Se.glint),red:Ws(Se.red,Se.redD,"#FF8A66"),teal:Ws(Se.teal,Se.tealD,"#3FA39D"),mint:Ws(Se.mint,Se.mintD),pick:(i,e)=>[[on(0,i,e),Se.ink],[on(1,i,e),Se.mustard],[on(3,i,e),Se.ink],[on(4,i,e),Se.paper]],line:(i,e)=>[[on(0,i,e),Se.ink],[on(1,i,e),Se.shade],[on(2,i,e),Se.paper]]},Gd=(i,e,t)=>{const n=Math.round(e/Rr),s=Math.round(t/Rr);return`<svg xmlns="http://www.w3.org/2000/svg" width="${n*Rr}" height="${s*Rr}" viewBox="0 0 ${n} ${s}" shape-rendering="crispEdges">${au[i](n,s).map(([r,a])=>`<path d="${r}" fill="${a}"/>`).join("")}</svg>`};function Wd(){return Object.keys(au).map(i=>`.ctg-port .p-${i}{border:8px solid transparent;border-image:url("data:image/svg+xml,${encodeURIComponent(Gd(i,34,34))}") 12 fill / 12px stretch;image-rendering:pixelated}`).join(`
`)}const Us=(i,e=24,t="currentColor")=>{if(!gc[i])throw new Error("icon "+i);return`<svg class="ic" data-name="icon ${i}" width="${e}" height="${e}" viewBox="0 0 24 24" fill="${t}" shape-rendering="crispEdges"><path fill-rule="evenodd" d="${gc[i]}"/></svg>`},Cl=(i,e,t=10,n=6,s=10)=>`<span class="bar" style="gap:2px">${Array.from({length:t},(r,a)=>`<i style="width:${n}px;height:${s}px;background:${a<Math.round(i*t)?i<=.2?Se.red:e:"rgba(163,189,181,.22)"}"></i>`).join("")}</span>`;function $d(i,e,t,n,s,r=0){const a=new Set;let o=0,l="",c="";for(let h=1;h<i.length;h++){const[u,d]=i[h-1].map(m=>m/e),[f,p]=i[h].map(m=>m/e),_=Math.max(1,Math.ceil(Math.max(Math.abs(f-u),Math.abs(p-d))));for(let m=0;m<=_;m++){const g=Math.round(u+(f-u)*m/_),M=Math.round(d+(p-d)*m/_),w=g+","+M;a.has(w)||(a.add(w),o++,c+=`M${g-.5} ${M-.5}h2v2h-2z`,(!r||o%(r*2)<r)&&(l+=`M${g} ${M}h1v1h-1z`))}}return`<svg class="abs" data-name="route" style="left:0;top:0" width="${n}" height="${s}" viewBox="0 0 ${n/e} ${s/e}" shape-rendering="crispEdges"><path d="${c}" fill="${Se.paper}"/><path d="${l}" fill="${t}"/></svg>`}const Xd=[{id:"north-dhaka-road",kind:"road",at:{lon:91.7543,lat:22.4129},game:[2567,0],to:"Dhaka-Chattogram highway, towards Kattali and Sitakunda"},{id:"north-hathazari",kind:"road",at:{lon:91.8188,lat:22.4061},game:[4809,0],to:"Oxygen and the Hathazari road"},{id:"east-kalurghat",kind:"road",at:{lon:91.948,lat:22.3016},game:[9216,4111],to:"Kalurghat and the Kaptai road"},{id:"south-anwara",kind:"road",at:{lon:91.948,lat:22.25},game:[9216,6016],to:"Over the Shah Amanat Bridge to Anwara and Cox's Bazar"},{id:"sea",kind:"water",at:{lon:91.7145,lat:22.1475},game:[1200,9800],to:"The Bay of Bengal past Anchorage A"}];function qd(i,e,t,n,s,r,a={x:0,z:0}){const o=n==="sampan"||n==="lighter",l=i.edge(e,t,r),c=o?1:-1,h=Math.max(0,s*.59-l*c)*.85;if((o||n==="foot"||n==="truck"||n==="bike")&&h>0&&l*c>=0){const u=i.edge(e+8,t,r)-i.edge(e-8,t,r),d=i.edge(e,t+8,r)-i.edge(e,t-8,r),f=c*h/Math.max(1,Math.hypot(u,d));e+=u*f,t+=d*f}return a.x=e,a.z=t,a}function Zd(i){const{corner:e,centre:t,scale:n,flatM:s,share:r,shift:a,mPerDeg:[o,l]}=i,c=1/n,h=s/r,u=(M,w)=>[(M-e.lon)*o/n,(e.lat-w)*l/n],[d,f]=u(t.lon,t.lat),p=M=>(M=Math.min(1,Math.max(0,M)),M*M*(3-2*M)),_=M=>c+(1-c)*p((M-r)/(1-r)),m=M=>M<h?M*_(M/h):M,g=M=>{let w=0,T=Math.max(M,h);for(let R=0;R<48;R++){const b=(w+T)/2;m(b)<M?w=b:T=b}return(w+T)/2};return{toLonLat(M,w){const T=M-a[0]-d,R=w-a[1]-f,b=Math.hypot(T,R),v=b>0?m(b)/b:c,E=d+T*v,F=f+R*v;return[e.lon+E*n/o,e.lat-F*n/l]},toGame(M,w){const[T,R]=u(M,w),b=T-d,v=R-f,E=Math.hypot(b,v),F=E>0?g(E)/E:1/c;return[d+b*F+a[0],f+v*F+a[1]]},scaleAt(M,w){const T=Math.hypot(M-a[0]-d,w-a[1]-f),R=.001;return T<h?[(m(T+R)-m(T))/R*n,_(T/h)*n]:[n,n]}}}const Kd=async i=>new Uint8Array(await new Response((await fetch(i)).body.pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),_t=(i,e,t=0)=>{let n=i*374761393+e*668265263+t*2147483647|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967296},ji=(i,e)=>{const t=Math.floor(i),n=Math.floor(e),s=i-t,r=e-n,a=s*s*(3-2*s),o=r*r*(3-2*r);return(_t(t,n)*(1-a)+_t(t+1,n)*a)*(1-o)+(_t(t,n+1)*(1-a)+_t(t+1,n+1)*a)*o},or=(i,e,t)=>{const n=Math.min(1,Math.max(0,(t-i)/(e-i)));return n*n*(3-2*n)},ou={main:9,road:6.5,lane:4,yard:12,quay:14,gate:12},Tt=2.4,Xn={field:1,trees:2,hill:3,port:4,grass:5,mud:6,town:7,mangrove:8};async function Yd(i){const e=m=>i.url("ctg-port/world/"+m),t=async m=>(await fetch(e(m))).json(),[n,s,r,a,o,l]=await Promise.all(["manifest.json","places.json","roads.json","port.json","channel.json","rails.json"].map(t)),c=n.cells+2,h=new Map,u=n.cellM,d=n.chunkM,f=Zd(n.lens),p=async(m,g)=>{const M=m+"_"+g;return m<0||g<0||m*d>=n.worldM[0]||g*d>=n.worldM[1]?null:(h.has(M)||h.set(M,await Kd(e(`chunks/${M}.gz`))),h.get(M))};async function _(m,g,M,w=.6){const T=Math.floor((m-M-16)/d),R=Math.floor((m+M+16)/d),b=Math.floor((g-M-16)/d),v=Math.floor((g+M+16)/d),E={};for(let Z=b;Z<=v;Z++)for(let D=T;D<=R;D++)E[D+"_"+Z]=await p(D,Z);const F=(Z,D,K)=>{const re=Math.floor(Z/n.cells),oe=Math.floor(D/n.cells),ie=E[re+"_"+oe];return ie?ie[K*c*c+(D-oe*n.cells+1)*c+Z-re*n.cells+1]:[255,255,1,0][K]},I=(Z,D,K)=>{const re=D/u-.5,oe=K/u-.5,ie=Math.floor(re),be=Math.floor(oe),Ae=re-ie,xe=oe-be;return(F(ie,be,Z)*(1-Ae)+F(ie+1,be,Z)*Ae)*(1-xe)+(F(ie,be+1,Z)*(1-Ae)+F(ie+1,be+1,Z)*Ae)*xe},O=(Z,D)=>(ji(Z*.045,D*.045)-.5)*9+(ji(Z*.15+9,D*.15)-.5)*3,W=(Z,D)=>F(Math.floor((Z+(ji(Z*.07+5,D*.07)-.5)*12)/u),Math.floor((D+(ji(Z*.07,D*.07+5)-.5)*12)/u),2),j=s.filter(Z=>Z.yard).map(Z=>Z.yard),y=(Z,D)=>j.some(K=>{const re=Z-K.a[0],oe=D-K.a[1],ie=re*K.dir[0]+oe*K.dir[1],be=re*K.across[0]+oe*K.across[1];return ie>0&&ie<K.len&&be>-4&&be<K.depth}),C=(Z,D)=>F(Math.floor(Z/u),Math.floor(D/u),2)===Xn.port||y(Z,D),z=(Z,D,K=w)=>{const re=I(0,Z,D)-128,oe=I(1,Z,D)-128,ie=re+(oe-re)*K;return C(Z,D)||C(Z+12,D)||C(Z-12,D)||C(Z,D+12)||C(Z,D-12)?ie:Math.abs(ie)<40?ie+O(Z,D)*(1-Math.abs(ie)/40)*.8:ie},k=(Z,D)=>C(Z,D)?Xn.port:W(Z,D),V=new Map,P=r.filter(Z=>Z.p.some(([D,K],re)=>{const[oe,ie]=Z.p[re-1]||[D,K];return Math.min(D,oe)<m+M+60&&Math.max(D,oe)>m-M-60&&Math.min(K,ie)<g+M+60&&Math.max(K,ie)>g-M-60}));for(const Z of P)for(let D=1;D<Z.p.length;D++){const K=Z.p[D-1],re=Z.p[D],oe=Math.max(1,Math.ceil(Math.hypot(re[0]-K[0],re[1]-K[1])/16));let ie="";for(let be=0;be<=oe;be++){const Ae=Math.floor((K[0]+(re[0]-K[0])*be/oe)/32)+"_"+Math.floor((K[1]+(re[1]-K[1])*be/oe)/32);Ae!==ie&&((V.get(Ae)||V.set(Ae,[]).get(Ae)).push([K,re,Z.c]),ie=Ae)}}const N=(Z,D)=>{let K=99,re="";const oe=Math.floor(Z/32),ie=Math.floor(D/32);for(let be=-1;be<=1;be++)for(let Ae=-1;Ae<=1;Ae++)for(const[xe,ke,Xe]of V.get(oe+be+"_"+(ie+Ae))||[]){const Pe=ke[0]-xe[0],Ve=ke[1]-xe[1],tt=Math.min(1,Math.max(0,((Z-xe[0])*Pe+(D-xe[1])*Ve)/(Pe*Pe+Ve*Ve||1))),ht=Math.hypot(Z-xe[0]-Pe*tt,D-xe[1]-Ve*tt)-ou[Xe]/2;ht<K&&(K=ht,re=Xe)}return[K,re]},H=(Z,D)=>{const K=z(Z,D);if(K>0)return C(Z,D)?-6:-Math.min(7,.25+K*.16);if(C(Z,D))return Tt;const re=Math.min(1,or(0,30,-K)),oe=I(3,Z,D)*n.heightStepM;return .1+1.4*or(0,6,-K)+oe*re+(ji(Z*.09,D*.09)-.5)*.5*or(3,14,-K)},se=s.map(Z=>[Math.hypot(Z.x-m,Z.z-g)/(Z.r||400),Z]).sort((Z,D)=>Z[0]-D[0])[0][1];return{edge:z,ground:k,height:H,road:N,near:se,tide:w,lines:P,isPort:C,inDepot:y}}return{man:n,places:s,roads:r,port:a,channel:o,rails:l,geo:f,region:_,place:m=>s.find(g=>g.key===m)}}function jd(i,e,t,n,s,r,a){const o=(u,d,f=0)=>Math.abs(u-t)<s/2+f&&Math.abs(d-n)<s/2+f,l=(u,d,f,p=0,_)=>{o(d,f)&&e.edge(d,f)<1&&r(u,d,_??e.height(d,f),f,p)},c=(u,d,f,p=0)=>{o(d,f,35)&&e.edge(d,f)>1&&a(u,d,0,f,p)};for(const u of i.places){const{x:d,z:f}=u;if(u.key==="gate"){l("bunting",d+10,f+5,.7),l("port_office",d+40,f-38,.7);for(const[p,_]of["helmet","boots","gloves","headlamp","radio","bike","tea","meal","pass","ticket","rope"].entries())l("item_"+_,d+12+p*1.4,f-17,.6,Tt+.05);l("weighbridge",d+30,f+16,.7),l("signal_ball",d+30,f-40,0,Tt+13),l("signal_cone_up",d+30,f-40,0,Tt+11),l("signal_cone_down",d+30,f-40,0,Tt+9)}if(u.key==="mess"&&(l("mess_house",d-4,f-4),l("date_palm",d-9,f+4),l("tea_stall",d+7,f-6),["driver","tally_clerk_man","lasher_b","docker_woman","rickshaw","cng","bus"].forEach((p,_)=>l(p,d+2+_*3,f+4,.3*_))),u.key==="rail"){const[p,_]=i.port.terminals[0].inland;for(let m=-3;m<5;m++){const g=d+p*32-m*13*_,M=f+_*32+m*13*p;l("flat_wagon",g,M,2.28),m%2===0&&l("container_40",g,M,2.28,Tt+1.45)}l("forklift",d+p*25-5,f+_*25+7),l("container_20",d+p*24+4,f+_*24+4),l("cargo_crate",d+p*26-3,f+_*26+4)}if(u.kind==="depot"&&(l("godown_warehouse",d-26,f-46),l("covered_van",d-7,f),l("driver",d-8,f+3)),u.kind==="berth"&&(l("signaller",d,f-2),l("tally_clerk_man",d-3,f-2),l("forklift",d+9,f+10),l("lasher_b",d+1,f-4)),u.ghat){const{out:p,x:_,z:m}=u.ghat,g=Math.atan2(p[0],p[1]);l("ghat_steps",_-4*p[0],m-4*p[1],g),["majhi","majhi_woman","fisherman","passenger","passenger_woman","crewman","pilot","cargo_jute","cargo_crate"].forEach((M,w)=>l(M,_-p[0]*10+p[1]*(w-4)*2,m-p[1]*10-p[0]*(w-4)*2,g)),["dingi","engine_nouka","sampan","terminal_pontoon","lighter","passenger_launch","shushuk_dolphin"].forEach((M,w)=>c(M,_+p[0]*(16+w*6)+p[1]*[-41,-27,-14,24,78,-80,-30][w],m+p[1]*(16+w*6)-p[0]*[-41,-27,-14,24,78,-80,-30][w],g+1.57))}if(u.kind==="anchorage"){for(const p of u.ships)c("bulk_carrier",p.x,p.z,p.head*Math.PI/180);c("sea_trawler",d+65,f),c("speedboat",d-31,f-19),c("tug",d+15,f+35)}if(u.key==="bridge"){let p=function(_,m,g){o(m,g,40)&&r(_,m,_==="bridge_pier"?0:4,g,Math.PI/2)};["bridge_pier","bridge_span_truss","bridge_span_girder","bridge_pylon_cable"].forEach((_,m)=>p(_,d+m*32,f))}}const h=["fuel_barge","k_type_ferry","coastal_ship","bulkhead","dredger","dredge_pipe","pilot_launch","tug","lighter","wreck","channel_marker","sea_trawler"];i.channel.buoys.forEach(([u,d],f)=>{c(f%2?"buoy_red":"buoy_green",u,d),c(h[f],u+12,d+28,1.65)});for(const u of i.port.berths){const d=(u.a[0]+u.b[0])/2,f=(u.a[1]+u.b[1])/2;if(o(d,f,140)){for(let p=-60;p<=60;p+=20)a("fender",d+u.dir[0]*p+u.out[0],1,f+u.dir[1]*p+u.out[1],Math.atan2(...u.out));c("tug",d+85*u.out[0],f+85*u.out[1],Math.atan2(...u.dir))}}for(let u=Math.floor((t-s/2)/24);u<=(t+s/2)/24;u++)for(let d=Math.floor((n-s/2)/24);d<=(n+s/2)/24;d++){const f=_t(u,d,58),p=(u+f)*24,_=(d+_t(u,d,59))*24;if(e.edge(p,_)>3){f<.34&&c(f<.1?"drift_log":f<.2?"net_floats":"hyacinth_mat",p,_,f*18);continue}e.isPort(p,_)&&Number(e.road(p,_)[0])>3&&f<.53?l(["docker","lasher","bollard","cargo_crate","passenger_woman","cargo_jute","tally_clerk","forklift"][Math.floor(f*15)],p,_,f*10):e.ground(p,_)===7&&f<.08&&Number(e.road(p,_)[0])>12&&l("town_block_b",p,_)}}function Ms(i){let e=2166136261;for(let t=0;t<i.length;t++)e^=i.charCodeAt(t),e=Math.imul(e,16777619);return e>>>0}function Hn(i){let e=Ms(i),t=Ms(i+""),n=Ms(i+""),s=1;const r=()=>{const o=(e+t|0)+s|0;return s=s+1|0,e=t^t>>>9,t=n+(n<<3)|0,n=n<<21|n>>>11,n=n+o|0,(o>>>0)/4294967296};for(let o=0;o<12;o++)r();return{next:r,range:(o,l)=>o+(l-o)*r(),int:(o,l)=>o+Math.floor((l-o+1)*r()),chance:o=>r()<o,pick:o=>o[Math.floor(r()*o.length)],weighted(o,l){const c=o.map(d=>Math.max(0,l(d))),h=c.reduce((d,f)=>d+f,0);if(!(h>0))return null;let u=r()*h;for(let d=0;d<o.length;d++)if(u-=c[d],u<0)return o[d];return o[o.length-1]},shuffle(o){const l=o.slice();for(let c=l.length-1;c>0;c--){const h=Math.floor(r()*(c+1));[l[c],l[h]]=[l[h],l[c]]}return l}}}const vc=["joar","bhata","sampan","ghat","nongor","dhew","jahaj","bandar","rashi","kul","char","ilish"];function _c(i=Math.random){return vc[Math.floor(i()*vc.length)]+"-"+String(Math.floor(i()*1e4)).padStart(4,"0")}const Es={money:900,punches:3,tickets:["trailer"],hourOfDay:7},xt={dayMin:1440,tideMin:745,springDays:14.77,meanM:2.6,neapAmpM:1.55,springAmpM:2.05,sunrise:360,sunset:1080,jobsPerSeason:8},fa=["winter","spring","monsoon","autumn"],xs={everyDays:4,hour:20,rent:1200,home:1600,growth:.06},Qi={at:i=>Math.min(4.6,1+.85*Math.log(1+i/2.8)),breatherEvery:5,breather:.6,offers:[.6,.9,1.15],maxTwists:3},yn={warnS:3,slackMin:1.3,slackMax:2,maxJobS:540,maxBigS:840,minHighWaterLeadS:150,maxRideM:1800},hn={bike:6,foot:1.6,run:3.8,truck:8,average:.75},$a={types:2,sites:5,areas:2},Ll={trailer:{price:0,en:"Trailer pass"},yard:{price:4e3,en:"Yard crane ticket",minJobs:3},crane:{price:7e3,en:"Crane ticket",minJobs:6},lighter:{price:5e3,en:"Lighter helm ticket",minJobs:5}},Ca={boots:{price:[450,900],adds:[.5,1],en:"Deck boots",does:"Rain slows you on deck by half as much, then not at all"},gloves:{price:[300,700],adds:[.12,.25],en:"Lashing gloves",does:"Rods and locks open faster"},headlamp:{price:[600],adds:[1],en:"Headlamp",does:"Lash at night without waiting for the floodlight"},radio:{price:[800,1600],adds:[1,2],en:"Radio",does:"Hear the next signal early. Then the pilot station: bars on the chart"},bike:{price:[2500,9e3],adds:[1.35,2.2],en:"Faster wheels",does:"A better bicycle, then a motorbike"}},ln={tea:10,teaEnergy:.12,meal:80,mealEnergy:.45,sleepH:6,energyMin:840,tiredSlow:.3,diesel:110},bn={perMinute:70,heatBonus:.22,bigBonus:.5,perMove:18,perTonne:.6,perPassenger:12,near:[40,100],streakCap:3,streakJob:.1,streakNear:.01},Di={perMinute:60,heatBonus:.22,bigBonus:.4,round:10,lateFactor:.5,floor:.4},gi={key:"high-water",everyS:20,keepRuns:50,version:1},rt={bayM:6.45,rowM:2.74,tierM:2.6,gantryMps:3.5,trolleyMps:2.4,hoistMps:2.6,lockS:1.2,gantryStartS:1,rows:6,bays:6,tiers:4,tiersFull:5,fill:[.7,.84],inboundEveryS:[36,50],callEveryS:[40,56],jobS:[300,420],callNoiseH:1.2,truckPatienceS:150,heavyOnLight:2,reeferRows:2,reeferWarmS:240,bands:[[0,3,"Next 3 h"],[3,12,"Today"],[12,30,"Tomorrow"],[30,999,"Later"]]},nt={departS:14,boxM:2.6,deckPadM:.3,g:9.81,trolleyMax:3,trolleyAcc:1.3,hoistMax:2.2,ropeMin:4,ropeMax:34,damping:.11,landTolM:.35,landTolSignallerM:.7,landSwingM:.35,landSpeed:.75,knockSpeed:1.5,cellClearM:3.2,gantryX:{laneA:-6,laneB:-10.5,apron:-16,shipFrom:4,shipTo:30},derrickX:{laneA:-5,laneB:-9,apron:-13,shipFrom:3,shipTo:18},moveTargetS:60,gust:{everyS:[25,50],forceN:[.6,1.4],lastS:6,warnS:3}},Fn={walkMps:1.4,rainSlow:.3,rodS:2.4,lockS:1.3,gangRate:.8,craneCycleS:6,dangerWarnS:3,stackGapM:2.6,bayGapM:7.2},Rt={crewTps:2,travelS:12,lightDraftM:1.9,fullDraftM:4.6,capacityT:[1200,2600],grabs:[18,24],grabEveryS:8,clearanceM:.6,listMaxDeg:4.5,trimMaxDeg:3,listPerT:.012,trimPerT:.006,swellDeg:[.4,2.2],spillShare:.4,aground:{liftS:6}},En={pickupS:24,alert3To4S:[200,260],landfallS:[480,560],winShare:.75,work:{stack:26,crane:14,lighter:8,lines:12,shed:10},weight:{stack:2,crane:5,lighter:4,lines:6,shed:1},crewRate:.55,moveMps:12},pa={mps:2.4,engineMps:4.2},Dt={stepS:1/60,bikeSprintMps:10,footViewM:50,rideViewM:70,craneViewM:56,truckViewM:90,waterViewM:110,deckViewM:34,gateWidthM:16,eyeM:1.15,refreshM:32,tideStep:.04,accelerationPerS:6},Et={tankL:4,litreM:4200,floodMps:3,spacingM:80,warningM:56,trafficMps:5,stopS:2,contactM:2.3,closeM:4.8,spawnM:180,berthM:18,wakeEveryS:34,wakeWarnS:5,boardM:22,reverseM:.5,gateS:3},Tn={transferS:8,truckTurnDegS:45,emptyMps:11,reverseMps:4,truckPickupM:15,loadS:2,truckAccelS:2,truckBrakeS:.65,trailerLengthM:10,hudS:.2},lu=Math.PI*2;function Qn(i,e=7){const t=i+e*60,n=Math.floor(t/xt.dayMin)+1,s=t-(n-1)*xt.dayMin;return{day:n,hour:Math.floor(s/60),minute:Math.floor(s%60),ofDay:s,night:s<xt.sunrise||s>xt.sunset}}const Jd=(i,e)=>.5+.5*Math.cos(lu*(i/xt.dayMin/xt.springDays+e));function On(i,e=0){const t=xt.neapAmpM+(xt.springAmpM-xt.neapAmpM)*Jd(i,e);return xt.meanM+t*Math.cos(lu*(i/xt.tideMin+e*7.3))}function cu(i,e=0){return Math.min(1,Math.max(0,(On(i,e)-(xt.meanM-xt.springAmpM))/(2*xt.springAmpM)))}const Qd=(i,e=0)=>On(i+30,e)-On(i-30,e);function ef(i,e,t){const n=xt.tideMin,s=e*7.3-0;let r=(Math.floor(i/n+s)-s)*n;const a=1;for(;;r+=n){let o=Math.round(r);for(let l=o-3;l<=Math.round(r)+3;l++)a*On(l,e)>a*On(o,e)&&(o=l);if(o>i)return{min:o,heightM:+On(o,e).toFixed(2)}}}function La(i,e=0){return ef(i,e)}function tf(i,e,t,n=0){for(let s=i;s<=i+xt.tideMin;s+=1)if(e+On(s,n)>=t)return s-i;return null}const Pa=(i,e)=>fa[(fa.indexOf(i)+Math.floor(e/xt.jobsPerSeason))%4],hu=(i,e=0,t=12)=>Array.from({length:t*4+1},(n,s)=>+On(i+s*15,e).toFixed(2));function nf(i,e,t){const n=a=>({berths:e.berths.filter(o=>o.term===a),blocks:e.blocks.filter(o=>o.term===a),sheds:e.sheds.filter(o=>o.term===a)}),s=i.map(a=>({id:a.id,key:a.key,name:a.en,bn:a.bn,kind:a.kind,x:a.x,z:a.z,links:a.links||[],board:a.board||[a.x,a.z],...a.kind==="berth"?n(a.key):{},ghat:a.ghat,crossing:a.crossing,pontoons:a.pontoons,yard:a.yard,ships:a.ships,water:a.water})),r=Object.fromEntries(s.map(a=>[a.key,a]));for(const[a,o]of Object.entries(t.water||{})){const[l,c]=a.split("-").map(h=>r[h]).filter(Boolean);l&&c&&((l.wlinks||=[]).push([c.id,o.m]),(c.wlinks||=[]).push([l.id,o.m]))}return s}function ws(i,e,t){if(e===t)return 0;const n=i[e],s=i[t],r=Math.hypot(n.x-s.x,n.z-s.z);if(Mc.has(n.kind)&&Mc.has(s.kind))return Math.round(r*1.25);const a=n.links.find(([o])=>o===t);return a?a[1]:Math.round(r*1.3)}const Mc=new Set(["gate","berth","rail"]),Xa={night:{w:3,cost:.25},rain:{w:4,cost:.35,seasons:["monsoon","spring"]},wind:{w:3,cost:.45,seasons:["spring","monsoon","autumn"],only:["hook","turnround","lighter"]},fog:{w:3,cost:.4,seasons:["winter"],only:["lighter","sampan"]},full:{w:4,cost:.4,only:["stack","rail"]},reefer:{w:3,cost:.3,only:["stack","haul"]},hold:{w:3,cost:.3,only:["stack"]},waterlog:{w:4,cost:.35,seasons:["monsoon"],only:["deliver"]},checkpoint:{w:3,cost:.2,only:["deliver"]},rush:{w:3,cost:.5,not:["signal","sampan"]},short:{w:3,cost:.4,only:["turnround","lash"]},springtide:{w:3,cost:.35,only:["lighter","sampan"]},wake:{w:3,cost:.3,only:["sampan"]}},sf=[["fog","wind"],["rain","fog"],["rush","short"]],aa={lash:{w:6,from:0,needs:"trailer",dwell:230,build:lf},haul:{w:6,from:0,needs:"trailer",dwell:250,build:cf},sampan:{w:3,from:0,needs:"trailer",dwell:0,build:hf},deliver:{w:5,from:1,needs:"trailer",dwell:120,build:uf},stack:{w:7,from:2,needs:"yard",dwell:0,build:df},rail:{w:3,from:4,needs:"yard",dwell:0,build:ff},hook:{w:7,from:3,needs:"crane",dwell:0,build:pf},lighter:{w:5,from:4,needs:"lighter",dwell:0,build:mf},turnround:{w:7,from:2,needs:"crane",big:!0,dwell:0,build:gf},signal:{w:5,from:4,needs:"trailer",big:!0,dwell:0,seasons:["spring","autumn","monsoon"],build:uu}},Pl=i=>Qi.at(i)*((i+1)%Qi.breatherEvery===0?Qi.breather:1),rf=(i,e)=>i.tickets.includes(e);function af(i,e){const t=`${e.seed}:${e.jobIndex}:${e.siteId}:${e.reroll||0}`,n=Pl(e.jobIndex),s=[],r=new Set,a=Pa(e.season,e.jobIndex);if(e.jobIndex===0&&!e.reroll&&i[e.siteId].key==="gate")return vf(i,e,t);for(let o=0;o<3;o++){let l=null;for(let c=0;c<40&&!l;c++){const h=Hn(`${t}:${o}:${c}`),u=c>14,d=h.weighted(Object.keys(aa),p=>{const _=aa[p];if(e.jobIndex<_.from||r.has(p)||_.seasons&&!_.seasons.includes(a)||p==="signal"&&e.storms===!1||o<2&&_.big||o===2&&!_.big&&c<24&&e.jobIndex>1)return 0;const m=rf(e,_.needs),g=!m&&o===2&&_.needs!=="trailer";return!m&&!g?0:_.w*(e.recent.types.includes(p)&&!u?.3:1)*(g&&!_.big?.6:1)}),f=d&&aa[d].build({sites:i,ctx:e,rng:h,loose:u,here:i[e.siteId],heat:n,season:a});f&&(l=Da(e,h,d,f,n*Qi.offers[o],o,t,a))}l||=du(i,e,t,o,n*Qi.offers[o],a),r.add(l.type),s.push(l)}return s}const We=(i,e,t={},n=null,s=12)=>({kind:e,site:i.id,port:["berth","rail","gate"].includes(i.kind),x:n?n[0]:i.board[0],z:n?n[1]:i.board[1],radiusM:s,p:{at:i.name,...t}}),zs=(i,e,t=1)=>i.rng.weighted(e,n=>t/(1+ws(i.sites,i.here.id,n.id)/1500)*(i.ctx.recent.sites.includes(n.id)&&!i.loose?.25:1)),Kt=i=>[(i.a[0]+i.b[0])/2,(i.a[1]+i.b[1])/2],un=(i,e)=>ws(i.sites,i.here.id,e.id);function Ia(i,e,t){const n=e.berths.filter(s=>!0);return n.length?i.rng.pick(n):null}const Tr=i=>"MV "+i.pick(["Sea","Coral","Blue","Teak","Bay","Ocean","Monsoon","Silver","Golden","Kingfisher"])+" "+i.pick(["Lotus","Mynah","Pearl","Gull","Wind","Crest","Heron","Spirit","Dawn","Harvest"]),of=["Colombo","Singapore","Port Klang","Tanjung Pelepas","Kolkata","Yangon"];function lf(i){const e=zs(i,i.sites.filter(s=>s.kind==="berth"));if(!e)return null;const t=Ia(i,e);if(!t)return null;const n=Tr(i.rng);return{stages:[We(e,"go",{berth:t.id},Kt(t),16),We(e,"lash",{berth:t.id,ship:n},Kt(t),60)],metres:un(i,e),ship:!0,p:{berth:t.id,term:e.key,ship:n}}}function cf(i){const e=zs(i,i.sites.filter(r=>r.kind==="berth"));if(!e)return null;const t=Ia(i,e),n=i.rng.pick(e.blocks);if(!t||!n)return null;const s=i.rng.int(4,6+Math.floor(i.heat));return{stages:[We(e,"go",{berth:t.id},Kt(t),16),We(e,"haul",{berth:t.id,block:n.id,n:s},Kt(t),400)],metres:un(i,e),dwell:Math.round(s*2*220/(hn.truck*hn.average)+s*24),moves:s,ship:!0,p:{berth:t.id,block:n.id,n:s,term:e.key,ship:Tr(i.rng)}}}function hf(i){const e=zs(i,i.sites.filter(s=>s.crossing));if(!e)return null;const t=i.rng.int(2,3+Math.floor(i.heat/2)),n=i.rng.int(4,8);return{stages:[We(e,"go",{},[e.ghat.x,e.ghat.z],10),We(e,"cross",{trips:t,pax:n},[e.ghat.x,e.ghat.z],900)],metres:un(i,e),dwell:t*(e.crossing.m/pa.engineMps+25),people:t*n,p:{trips:t,pax:n}}}function uf(i){const e=zs(i,i.sites.filter(a=>a.kind==="berth")),t=e&&i.rng.weighted(i.sites.filter(a=>a.kind==="depot"),a=>ws(i.sites,e.id,a.id)<3600?1:0);if(!e||!t)return null;const n=i.rng.pick(e.blocks),s=ws(i.sites,e.id,t.id),r=e.key==="gcb"?i.sites.find(a=>a.key==="gate"):e;return{stages:[We(e,"go",{block:n.id},n.a,14),We(r,"gate",{},null,10),We(t,"drive",{},t.yard.gate,20),We(t,"reverse",{slot:i.rng.int(1,12)},t.yard.a,30)],metres:un(i,e),dwell:s/(hn.truck*hn.average)+100,p:{term:e.key,block:n.id,to:t.name,km:(s/1e3).toFixed(1)}}}function df(i){const e=zs(i,i.sites.filter(s=>s.kind==="berth"&&s.blocks.some(r=>r.kind==="rtg"||r.kind==="stack")));if(!e)return null;const t=i.rng.pick(e.blocks),n=i.ctx.jobIndex>=4&&i.rng.chance(.4);return{stages:[We(e,"go",{block:t.id},t.a,14),...n?[We(e,"board",{who:"clerk",n:1},t.a,14)]:[],We(e,"stack",{block:t.id,kind:t.kind,reefer:!!t.reefer},t.a,120)],metres:un(i,e),dwell:380+(n?10:0),p:{block:t.id,term:e.key,clerk:n}}}function ff(i){const e=i.sites.find(n=>n.kind==="rail");if(!e)return null;const t=i.rng.int(6,10);return{stages:[We(e,"go"),We(e,"stack",{rail:!0,wagons:t})],metres:un(i,e),dwell:330,p:{wagons:t}}}function pf(i){const e=zs(i,i.sites.filter(r=>r.kind==="berth"));if(!e)return null;const t=Ia(i,e);if(!t)return null;const n=i.rng.int(6,8+Math.floor(i.heat)),s=Tr(i.rng);return{stages:[We(e,"go",{berth:t.id},Kt(t),16),We(e,"hook",{berth:t.id,rig:t.kind==="geared"?"derrick":"gantry",n,ship:s},Kt(t),80)],metres:un(i,e),dwell:n*58,moves:n,ship:!0,p:{berth:t.id,n,rig:t.kind==="geared"?"the ship's crane":"the gantry",ship:s,term:e.key}}}function mf(i){const e=i.sites.find(r=>r.key==="banglabazar"),t=i.rng.weighted(i.sites.filter(r=>r.kind==="anchorage"),r=>r.key==="anch_c"?3:1);if(!e||!t)return null;const n=i.rng.pick(["wheat","cement clinker","raw sugar","fertiliser","lentils"]),s=Qn(i.ctx.min||0).night;return{stages:[We(e,"go",{},[e.ghat.x,e.ghat.z],12),We(e,"board",{who:"crew",n:2},[e.ghat.x,e.ghat.z],12),...s?[We(e,"board",{who:"sareng",n:1},[e.ghat.x,e.ghat.z],12)]:[],We(t,"transfer",{cut:"down the river on the ebb"},[t.ships[0].x,t.ships[0].z]),We(t,"load",{cargo:n},[t.ships[0].x,t.ships[0].z],80),We(t,"bar",{},null,120),We(e,"transfer",{cut:"up the river on the flood"}),We(e,"unload",{},e.pontoons[1],20)],metres:un(i,e),dwell:350,p:{cargo:n,from:t.name,ship:Tr(i.rng)}}}function gf(i){const e=i.rng.weighted(i.sites.filter(a=>a.kind==="berth"),a=>i.ctx.recent.areas.includes(a.key)?i.loose?.1:0:1);if(!e)return null;const t=Ia(i,e);if(!t)return null;const n=i.rng.int(7,8+Math.floor(i.heat/2)),s=i.rng.int(3,4),r=Tr(i.rng);return{stages:[We(e,"go",{berth:t.id},Kt(t),16),We(e,"board",{who:"gang",n:s,signaller:!0},Kt(t),16),We(e,"lash",{berth:t.id,ship:r,first:!0},Kt(t),60),We(e,"hook",{berth:t.id,rig:t.kind==="geared"?"derrick":"gantry",n,ship:r},Kt(t),80),We(e,"sail",{berth:t.id,ship:r},Kt(t),30)],metres:un(i,e),dwell:120+n*46,moves:n,ship:!0,area:e.key,p:{ship:r,berth:t.id,n,gang:s,from:i.rng.pick(of),term:e.key}}}function uu(i){const e=i.sites.find(n=>n.key==="gate");if(i.ctx.recent.areas.includes("storm")&&!i.loose)return null;const t=i.rng.int(2,3);return{stages:[We(e,"go"),We(e,"board",{who:"crew",n:t}),We(e,"storm",{signal:i.rng.pick([6,7,8,9])},null,3e3)],metres:un(i,e),dwell:500,area:"storm",p:{crew:t}}}function vf(i,e,t){const n=i.find(d=>d.key==="gcb"),s=i.find(d=>d.key==="sadarghat"),r=i[e.siteId],a=Pa(e.season,0),o=[],l=(d,f,p)=>{const _=Da(e,Hn(`${t}:first:${d}`),f,p,Pl(0)*Qi.offers[d],d,t,a)||du(i,e,t,d,1,a);o.push(_)},c=n.berths[2],h=n.blocks[2],u={sites:i,here:r,rng:Hn(t+":first")};return l(0,"lash",{stages:[We(n,"go",{berth:c.id},Kt(c),16),We(n,"lash",{berth:c.id,ship:"MV Teak Wind"},Kt(c),60)],metres:un(u,n),ship:!0,p:{berth:c.id,term:"gcb",ship:"MV Teak Wind"}}),l(1,"haul",{stages:[We(n,"go",{berth:n.berths[4].id},Kt(n.berths[4]),16),We(n,"haul",{berth:n.berths[4].id,block:h.id,n:5},Kt(n.berths[4]),400)],metres:un(u,n),dwell:Math.round(2200/(hn.truck*hn.average)+120),moves:5,ship:!0,p:{berth:n.berths[4].id,block:h.id,n:5,term:"gcb",ship:"MV Coral Gull"}}),l(2,"sampan",{stages:[We(s,"go",{},[s.ghat.x,s.ghat.z],10),We(s,"cross",{trips:2,pax:6},[s.ghat.x,s.ghat.z],900)],metres:un(u,s),dwell:2*(s.crossing.m/pa.engineMps+25),people:12,p:{trips:2,pax:6}}),o}function Da(i,e,t,n,s,r,a,o){const l=aa[t],c=[];let h=s-1+(l.big?.5:0);const u=n.stages[0],d=n.ride??n.metres,f=n.metres/(hn.bike*hn.average)+(n.dwell??l.dwell)+n.stages.length*6>(l.big?yn.maxBigS:yn.maxJobS);if((d>(l.big?yn.maxRideM/3:yn.maxRideM)||f&&d>400)&&u.kind!=="transfer"){const F=u.port;n={...n,stages:[{kind:"transfer",site:u.site,x:u.x,z:u.z,radiusM:30,p:{at:u.p.at,cut:F?"bus":"tempo"}},...n.stages],metres:n.metres-d,dwell:(n.dwell??l.dwell)+30}}Qn(i.min||0).night&&t!=="signal"&&c.push("night");for(let F=c.length;F<Qi.maxTwists&&h>.25;F++){const I=e.weighted(Object.keys(Xa),O=>{const W=Xa[O];return O==="night"||c.includes(O)||W.cost>h||W.only&&!W.only.includes(t)||W.not&&W.not.includes(t)||W.seasons&&!W.seasons.includes(o)||sf.some(j=>j.includes(O)&&c.some(y=>j.includes(y)))?0:W.w});if(!I||e.chance(.25))break;c.push(I),h-=Xa[I].cost}const _=n.metres/(hn.bike*hn.average),m=n.dwell??l.dwell,g=Math.round(_+m+n.stages.length*6);if(g>(l.big?yn.maxBigS:yn.maxJobS))return null;let M=null,w=null;if(n.ship){const F=i.min||0,I=c.includes("rush")?1.15:Math.max(yn.slackMin,yn.slackMax-.12*s);let O=La(F+Math.max(yn.minHighWaterLeadS,g*I)/1,i.phase||0);w=O,M=Math.round(O.min-F)}else c.includes("rush")&&(M=Math.ceil(g*1.25));const T=!!l.big,R=i.tickets.includes(l.needs)?null:l.needs,b=(F,I)=>Math.round(F/I)*I,v=g/60,E=Math.max(Di.round,b(v*Di.perMinute*(1+Di.heatBonus*s)*(T?1+Di.bigBonus:1),Di.round));return{id:`${a}:${r}`,slot:r,type:t,big:T,tryout:R,stages:n.stages,metres:Math.round(n.metres),people:n.people||0,moves:n.moves||0,area:n.area,twists:c,season:o,heat:+s.toFixed(2),expectedS:g,timeLimitS:M,highWater:w,pay:E,score:Math.round(v*bn.perMinute*(1+bn.heatBonus*s)*(T?1+bn.bigBonus:1)),p:n.p}}function du(i,e,t,n,s,r){const a=i[e.siteId],o=i.filter(d=>d.kind==="berth").sort((d,f)=>ws(i,a.id,d.id)-ws(i,a.id,f.id)),l=o[0],c=l.berths[(e.jobIndex+n*3)%l.berths.length],h={sites:i,here:a},u=Da({...e,tickets:e.tickets},Hn(`${t}:${n}:last`),"lash",{stages:[We(l,"go",{berth:c.id},Kt(c),16),We(l,"lash",{berth:c.id,ship:"MV Bay Heron"},Kt(c),60)],metres:un(h,l),ship:!0,p:{berth:c.id,term:l.key,ship:"MV Bay Heron"}},s,n,t,r);if(!u)throw new Error(`no job at all from ${a.name}`);return u}function _f(i,e,t,n){const s=Pl(e.jobIndex),r=Pa(e.season,e.jobIndex),a=e.seed+":alert:"+e.jobIndex,o=Hn(a),l=uu({sites:i,ctx:e,rng:o,loose:!0,here:i[e.siteId]}),c=Da(e,o,"signal",l,s,2,a,r);return Object.assign(c.stages.find(h=>h.kind==="storm").p,{signal:t,alert:n}),c}const Io=({seed:i,season:e,who:t="man",siteId:n=0,logbook:s=[],storms:r=!0})=>({seed:i,season:e,who:t,siteId:n,storms:r,jobIndex:0,reroll:0,punches:0,money:Es.money,score:0,streak:1,bestStreak:1,min:0,phase:Ms(i)%1e3/1e3,tickets:[...Es.tickets],tools:{boots:0,gloves:0,headlamp:0,radio:0,bike:0},needs:{energy:1,fuel:1},dues:{next:xs.everyDays,paid:0,short:0},aboard:{gang:0,crew:0,signaller:0,clerk:0,sareng:0,people:0},recent:{types:[],sites:[],areas:[]},job:null,stage:0,stageProgress:0,jobClockS:0,sim:null,logbook:[...s],pose:null,safePose:null,stats:{jobs:0,big:0,moves:0,rehandles:0,tonnes:0,people:0,metres:0,near:0,failed:0,ships:0,tryouts:0},over:null}),Mf=(i,e)=>af(i,{...e,tickets:e.tickets}),Na=i=>Pa(i.season,i.jobIndex),As=i=>Qn(i.min,Es.hourOfDay),xc=(i,e)=>{const t=Math.round(e*i.streak);return i.score+=t,t},qa=(i,e)=>{i.streak=Math.min(bn.streakCap,Math.max(1,+(i.streak+e).toFixed(2))),i.bestStreak=Math.max(i.bestStreak,i.streak)},Za=(i,e,t)=>[e,...i.filter(n=>n!==e)].slice(0,t),fu=i=>Math.round((xs.rent+xs.home)*Math.pow(1+xs.growth,i.dues.paid)/10)*10,Zt={reroll(i){i.reroll+=1},take(i,e){Object.assign(i,{job:e,stage:0,stageProgress:0,jobClockS:0,sim:null})},time(i,e,t=!0){i.min+=e,i.job&&(i.jobClockS+=e),t&&(i.needs.energy=Math.max(0,i.needs.energy-e/ln.energyMin));const n=Qn(i.min,Es.hourOfDay);return n.day>i.dues.next||n.day===i.dues.next&&n.hour>=xs.hour?Zt.payDues(i):null},payDues(i){const e=fu(i);if(i.dues.next+=xs.everyDays,i.money>=e)return i.money-=e,i.dues.paid+=1,{paid:e};const t=i.money;i.money=0,i.dues.short+=1,i.dues.paid+=1;const n=Zt.punch(i);return{paid:t,short:e-t,goesOn:n}},stageDone(i){const e=i.job.stages[i.stage],t=e.p||{};return(e.kind==="transfer"||e.kind==="drive")&&(i.siteId=e.site),e.kind==="board"&&(i.aboard[t.who]=(i.aboard[t.who]||0)+(t.n||1),t.signaller&&(i.aboard.signaller=1)),i.stage+=1,i.stageProgress=0,i.sim=null,i.stage>=i.job.stages.length?"done":"next"},complete(i,{result:e=1,moves:t=0,rehandles:n=0,tonnes:s=0,people:r=0}={}){const a=i.job,o=a.timeLimitS&&i.jobClockS>a.timeLimitS,l=(o?Di.lateFactor:1)*(Di.floor+(1-Di.floor)*Math.min(1,e)),c=xc(i,a.score*l+t*bn.perMove+s*bn.perTonne+r*bn.perPassenger),h=Math.round(a.pay*l/10)*10;i.money+=h;const u=i.stats;Object.assign(u,{jobs:u.jobs+1,big:u.big+(a.big?1:0),moves:u.moves+t,rehandles:u.rehandles+n,tonnes:u.tonnes+Math.round(s),people:u.people+r,metres:u.metres+a.metres,ships:u.ships+(a.p.ship?1:0)});let d=null;return a.tryout&&e>=.7&&!i.tickets.includes(a.tryout)&&(i.tickets.push(a.tryout),d=a.tryout,u.tryouts+=1),a.p.ship&&(i.logbook=[{ship:a.p.ship,berth:a.p.berth,moves:t,day:Qn(i.min).day,seed:i.seed},...i.logbook].slice(0,200)),!o&&e>=.7&&qa(i,bn.streakJob*(a.big?2:1)),yc(i),{score:c,pay:h,late:!!o,ticket:d}},fail(i,{harm:e=!1}={}){const t=i.job?.big;return qa(i,-.3),i.stats.failed+=1,yc(i),t||e?Zt.punch(i):!0},near(i,e){const t=xc(i,bn.near[0]+(bn.near[1]-bn.near[0])*Math.min(1,Math.max(0,e)));return qa(i,bn.streakNear),i.stats.near+=1,t},punch(i){return i.punches+=1,i.streak=1,i.punches>=Es.punches?(i.over={siteId:i.siteId,why:"punches"},!1):!0},buy(i,e){const t=Ca[e],n=i.tools[e];return n>=t.price.length||i.money<t.price[n]?!1:(i.money-=t.price[n],i.tools[e]+=1,!0)},ticket(i,e){const t=Ll[e];return i.tickets.includes(e)||i.money<t.price||i.stats.jobs<("minJobs"in t?t.minJobs:0)?!1:(i.money-=t.price,i.tickets.push(e),!0)},tea(i){return i.money<ln.tea?!1:(i.money-=ln.tea,i.needs.energy=Math.min(1,i.needs.energy+ln.teaEnergy),!0)},meal(i){return i.money<ln.meal?!1:(i.money-=ln.meal,i.needs.energy=Math.min(1,i.needs.energy+ln.mealEnergy),!0)},sleep(i){const e=Zt.time(i,ln.sleepH*60,!1);return i.needs.energy=1,e}},ni=i=>({sendGang:i.aboard.gang>0,guide:i.aboard.signaller>0,hours:i.aboard.clerk>0,sendCrew:i.aboard.crew>0,nightBar:i.aboard.sareng>0||i.tools.radio>=2});function yc(i){const e=i.job,t=e.stages.at(-1).site;e.area&&(i.recent.areas=Za(i.recent.areas,e.area,$a.areas)),i.recent.types=Za(i.recent.types,e.type,$a.types),i.recent.sites=Za(i.recent.sites,t,$a.sites),Object.assign(i,{job:null,stage:0,stageProgress:0,jobClockS:0,sim:null,jobIndex:i.jobIndex+1,reroll:0,siteId:t,aboard:{gang:0,crew:0,signaller:0,clerk:0,sareng:0,people:0}})}const Sc=(i,e)=>i.tools[e]?Ca[e].adds[i.tools[e]-1]:0,xf=(i,e=0)=>({id:`${i.seed}:${i.stats.jobs}:${i.score}`,seed:i.seed,season:i.season,who:i.who,score:i.score,when:e,bestStreak:i.bestStreak,days:Qn(i.min).day,tickets:i.tickets.length,...i.stats});const Il="187",yf=0,bc=1,Sf=2,lr=1,bf=2,tr=3,ki=0,dn=1,Nn=2,ys=0,cr=1,Tc=2,Ec=3,wc=4,Tf=5,vs=100,Ef=101,wf=102,Af=103,Rf=104,Cf=200,Lf=201,Pf=202,If=203,pu=204,mu=205,Df=206,Nf=207,Uf=208,zf=209,kf=210,Ff=211,Of=212,Bf=213,Hf=214,Do=0,No=1,Uo=2,pr=3,zo=4,ko=5,Fo=6,Oo=7,Dl=0,Vf=1,Gf=2,vi=0,gu=1,vu=2,_u=3,Mu=4,xu=5,yu=6,Su=7,Ac="attached",Wf="detached",bu=300,Rs=301,mr=302,Ka=303,Ya=304,Cs=1e3,Yn=1001,ma=1002,kt=1003,Tu=1004,nr=1005,Wt=1006,oa=1007,jn=1008,gn=1009,Eu=1010,wu=1011,gr=1012,Nl=1013,ei=1014,vn=1015,ti=1016,Ul=1017,zl=1018,Ls=1020,Au=35902,Ru=35899,Cu=1021,Lu=1022,wn=1023,Fi=1026,Ui=1027,Ua=1028,kl=1029,es=1030,Fl=1031,Ol=1033,la=33776,ca=33777,ha=33778,ua=33779,Bo=35840,Ho=35841,Vo=35842,Go=35843,Wo=36196,$o=37492,Xo=37496,qo=37488,Zo=37489,ga=37490,Ko=37491,Yo=37808,jo=37809,Jo=37810,Qo=37811,el=37812,tl=37813,nl=37814,il=37815,sl=37816,rl=37817,al=37818,ol=37819,ll=37820,cl=37821,hl=36492,ul=36494,dl=36495,fl=36283,pl=36284,va=36285,ml=36286,vr=2300,_r=2301,ja=2302,Rc=2303,Cc=2400,Lc=2401,Pc=2402,$f=2500,Xf=0,Pu=1,gl=2,qf=3200,_a=0,Zf=1,Ni="",qt="srgb",_n="srgb-linear",Ma="linear",lt="srgb",Ja=7680,Kf=519,Yf=512,jf=513,Jf=514,Iu=515,Qf=516,ep=517,Du=518,Nu=519,Uu=35044,Ic="300 es",zn=2e3,Mr=2001;function tp(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function np(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function xr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ip(){const i=xr("canvas");return i.style.display="block",i}const Dc={};function xa(...i){const e="THREE."+i.shift();console.log(e,...i)}function zu(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Le(...i){i=zu(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ze(...i){i=zu(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Ss(...i){const e=i.join(" ");e in Dc||(Dc[e]=!0,Le(...i))}function sp(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}const rp={[Do]:Do,[Uo]:Fo,[zo]:zo,[pr]:ko,[No]:No,[Fo]:Uo,[Oo]:Oo,[ko]:pr};class ns{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){const n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){const n=this._listeners;if(n===void 0)return;const s=n[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const n=t[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Nc=1234567;const hr=Math.PI/180,Ps=180/Math.PI;function ii(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]+"-"+en[e&255]+en[e>>8&255]+"-"+en[e>>16&15|64]+en[e>>24&255]+"-"+en[t&63|128]+en[t>>8&255]+"-"+en[t>>16&255]+en[t>>24&255]+en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]).toLowerCase()}function Je(i,e,t){return Math.max(e,Math.min(t,i))}function Bl(i,e){return(i%e+e)%e}function ap(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function op(i,e,t){return i!==e?(t-i)/(e-i):0}function ur(i,e,t){return(1-t)*i+t*e}function lp(i,e,t,n){return ur(i,e,1-Math.exp(-t*n))}function cp(i,e=1){return e-Math.abs(Bl(i,e*2)-e)}function hp(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function up(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function dp(i,e){return i+Math.floor(Math.random()*(e-i+1))}function fp(i,e){return i+Math.random()*(e-i)}function pp(i){return i*(.5-Math.random())}function mp(i){i!==void 0&&(Nc=i);let e=Nc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function gp(i){return i*hr}function vp(i){return i*Ps}function _p(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Mp(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function ku(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function xp(i,e,t,n,s){const r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*p,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*p,o*c);break;case"ZYZ":i.set(l*p,l*f,o*h,o*c);break;default:Le("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function za(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Hl(i,e){if(e.constructor===Float32Array)return i;const t=za(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Vl(i,e){if(e.constructor===Float32Array)return i;const t=za(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}const yp={DEG2RAD:hr,RAD2DEG:Ps,generateUUID:ii,clamp:Je,euclideanModulo:Bl,mapLinear:ap,inverseLerp:op,lerp:ur,damp:lp,pingpong:cp,smoothstep:hp,smootherstep:up,randInt:dp,randFloat:fp,randFloatSpread:pp,seededRandom:mp,degToRad:gp,radToDeg:vp,isPowerOfTwo:_p,ceilPowerOfTwo:Mp,floorPowerOfTwo:ku,setQuaternionFromProperEuler:xp,normalize:Vl,denormalize:Hl};class Ye{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class yi{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],p=r[a+2],_=r[a+3];if(u!==_||l!==d||c!==f||h!==p){let m=l*d+c*f+h*p+u*_;m<0&&(d=-d,f=-f,p=-p,_=-_,m=-m);let g=1-o;if(m<.9995){const M=Math.acos(m),w=Math.sin(M);g=Math.sin(g*M)/w,o=Math.sin(o*M)/w,l=l*g+d*o,c=c*g+f*o,h=h*g+p*o,u=u*g+_*o}else{l=l*g+d*o,c=c*g+f*o,h=h*g+p*o,u=u*g+_*o;const M=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=M,c*=M,h*=M,u*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){const o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-o*f,e[t+2]=c*p+h*f+o*d-l*u,e[t+3]=h*p-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:Le("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){const f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){const f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class G{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Uc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Uc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Qa.copy(this).projectOnVector(e),this.sub(Qa)}reflect(e){return this.sub(Qa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Qa=new G,Uc=new yi;class Be{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],_=s[0],m=s[3],g=s[6],M=s[1],w=s[4],T=s[7],R=s[2],b=s[5],v=s[8];return r[0]=a*_+o*M+l*R,r[3]=a*m+o*w+l*b,r[6]=a*g+o*T+l*v,r[1]=c*_+h*M+u*R,r[4]=c*m+h*w+u*b,r[7]=c*g+h*T+u*v,r[2]=d*_+f*M+p*R,r[5]=d*m+f*w+p*b,r[8]=d*g+f*T+p*v,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=t*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/p;return e[0]=u*_,e[1]=(s*c-h*n)*_,e[2]=(o*n-s*a)*_,e[3]=d*_,e[4]=(h*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=f*_,e[7]=(n*l-c*t)*_,e[8]=(a*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return Ss("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(eo.makeScale(e,t)),this}rotate(e){return Ss("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(eo.makeRotation(-e)),this}translate(e,t){return Ss("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(eo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const eo=new Be,zc=new Be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kc=new Be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Sp(){const i={enabled:!0,workingColorSpace:_n,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===lt&&(s.r=_i(s.r),s.g=_i(s.g),s.b=_i(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===lt&&(s.r=bs(s.r),s.g=bs(s.g),s.b=bs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ni?Ma:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[_n]:{primaries:e,whitePoint:n,transfer:Ma,toXYZ:zc,fromXYZ:kc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:qt},outputColorSpaceConfig:{drawingBufferColorSpace:qt}},[qt]:{primaries:e,whitePoint:n,transfer:lt,toXYZ:zc,fromXYZ:kc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:qt}}}),i}const je=Sp();function _i(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function bs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let is;class bp{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{is===void 0&&(is=xr("canvas")),is.width=e.width,is.height=e.height;const s=is.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=is}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=xr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=_i(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(_i(t[n]/255)*255):t[n]=_i(t[n]);return{data:t,width:e.width,height:e.height}}else return Le("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Tp=0;class Gl{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=ii(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(to(s[a].image)):r.push(to(s[a]))}else r=to(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function to(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?bp.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Le("Texture: Unable to serialize Texture."),{})}let Ep=0;const no=new G;class $t extends ns{constructor(e=$t.DEFAULT_IMAGE,t=$t.DEFAULT_MAPPING,n=Yn,s=Yn,r=Wt,a=jn,o=wn,l=gn,c=$t.DEFAULT_ANISOTROPY,h=Ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=ii(),this.name="",this.source=new Gl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ye(0,0),this.repeat=new Ye(1,1),this.center=new Ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Be,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(no).x}get height(){return this.source.getSize(no).y}get depth(){return this.source.getSize(no).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const n=e[t];if(n===void 0){Le(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Le(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==bu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Cs:e.x=e.x-Math.floor(e.x);break;case Yn:e.x=e.x<0?0:1;break;case ma:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Cs:e.y=e.y-Math.floor(e.y);break;case Yn:e.y=e.y<0?0:1;break;case ma:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}$t.DEFAULT_IMAGE=null;$t.DEFAULT_MAPPING=bu;$t.DEFAULT_ANISOTROPY=1;class pt{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],_=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const w=(c+1)/2,T=(f+1)/2,R=(g+1)/2,b=(h+d)/4,v=(u+_)/4,E=(p+m)/4;return w>T&&w>R?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=b/n,r=v/n):T>R?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=b/s,r=E/s):R<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),n=v/r,s=E/r),this.set(n,s,r,t),this}let M=Math.sqrt((m-p)*(m-p)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(m-p)/M,this.y=(u-_)/M,this.z=(d-h)/M,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class wp extends ns{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new pt(0,0,e,t),this.scissorTest=!1,this.viewport=new pt(0,0,e,t),this.textures=[];const s=n.count;for(let r=0;r<s;r++)this.textures[r]=new $t({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Wt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new Gl(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Jn extends wp{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class Fu extends $t{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=kt,this.minFilter=kt,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ap extends $t{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=kt,this.minFilter=kt,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class $e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,u,d,f,p,_,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,d,f,p,_,m)}set(e,t,n,s,r,a,o,l,c,h,u,d,f,p,_,m){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=_,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new $e().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,n=e.elements,s=1/ss.setFromMatrixColumn(e,0).length(),r=1/ss.setFromMatrixColumn(e,1).length(),a=1/ss.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){const d=a*h,f=a*u,p=o*h,_=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-_*c,t[9]=-o*l,t[2]=_-d*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){const d=l*h,f=l*u,p=c*h,_=c*u;t[0]=d+_*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=_+d*o,t[10]=a*l}else if(e.order==="ZXY"){const d=l*h,f=l*u,p=c*h,_=c*u;t[0]=d-_*o,t[4]=-a*u,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=_-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const d=a*h,f=a*u,p=o*h,_=o*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+_,t[1]=l*u,t[5]=_*c+d,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,f=a*c,p=o*l,_=o*c;t[0]=l*h,t[4]=_-d*u,t[8]=p*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-_*u}else if(e.order==="XZY"){const d=a*l,f=a*c,p=o*l,_=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+_,t[5]=a*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=o*h,t[10]=_*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Rp,e,Cp)}lookAt(e,t,n){const s=this.elements;return fn.subVectors(e,t),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),Ei.crossVectors(n,fn),Ei.lengthSq()===0&&(Math.abs(n.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),Ei.crossVectors(n,fn)),Ei.normalize(),Cr.crossVectors(fn,Ei),s[0]=Ei.x,s[4]=Cr.x,s[8]=fn.x,s[1]=Ei.y,s[5]=Cr.y,s[9]=fn.y,s[2]=Ei.z,s[6]=Cr.z,s[10]=fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],_=n[6],m=n[10],g=n[14],M=n[3],w=n[7],T=n[11],R=n[15],b=s[0],v=s[4],E=s[8],F=s[12],I=s[1],O=s[5],W=s[9],j=s[13],y=s[2],C=s[6],z=s[10],k=s[14],V=s[3],P=s[7],N=s[11],H=s[15];return r[0]=a*b+o*I+l*y+c*V,r[4]=a*v+o*O+l*C+c*P,r[8]=a*E+o*W+l*z+c*N,r[12]=a*F+o*j+l*k+c*H,r[1]=h*b+u*I+d*y+f*V,r[5]=h*v+u*O+d*C+f*P,r[9]=h*E+u*W+d*z+f*N,r[13]=h*F+u*j+d*k+f*H,r[2]=p*b+_*I+m*y+g*V,r[6]=p*v+_*O+m*C+g*P,r[10]=p*E+_*W+m*z+g*N,r[14]=p*F+_*j+m*k+g*H,r[3]=M*b+w*I+T*y+R*V,r[7]=M*v+w*O+T*C+R*P,r[11]=M*E+w*W+T*z+R*N,r[15]=M*F+w*j+T*k+R*H,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],_=e[7],m=e[11],g=e[15],M=l*f-c*d,w=o*f-c*u,T=o*d-l*u,R=a*f-c*h,b=a*d-l*h,v=a*u-o*h;return t*(_*M-m*w+g*T)-n*(p*M-m*R+g*b)+s*(p*w-_*R+g*v)-r*(p*T-_*b+m*v)}determinantAffine(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],_=e[13],m=e[14],g=e[15],M=t*o-n*a,w=t*l-s*a,T=t*c-r*a,R=n*l-s*o,b=n*c-r*o,v=s*c-r*l,E=h*_-u*p,F=h*m-d*p,I=h*g-f*p,O=u*m-d*_,W=u*g-f*_,j=d*g-f*m,y=M*j-w*W+T*O+R*I-b*F+v*E;if(y===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/y;return e[0]=(o*j-l*W+c*O)*C,e[1]=(s*W-n*j-r*O)*C,e[2]=(_*v-m*b+g*R)*C,e[3]=(d*b-u*v-f*R)*C,e[4]=(l*I-a*j-c*F)*C,e[5]=(t*j-s*I+r*F)*C,e[6]=(m*T-p*v-g*w)*C,e[7]=(h*v-d*T+f*w)*C,e[8]=(a*W-o*I+c*E)*C,e[9]=(n*I-t*W-r*E)*C,e[10]=(p*b-_*T+g*M)*C,e[11]=(u*T-h*b-f*M)*C,e[12]=(o*F-a*O-l*E)*C,e[13]=(t*O-n*F+s*E)*C,e[14]=(_*w-p*R-m*M)*C,e[15]=(h*R-u*w+d*M)*C,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,_=a*h,m=a*u,g=o*u,M=l*c,w=l*h,T=l*u,R=n.x,b=n.y,v=n.z;return s[0]=(1-(_+g))*R,s[1]=(f+T)*R,s[2]=(p-w)*R,s[3]=0,s[4]=(f-T)*b,s[5]=(1-(d+g))*b,s[6]=(m+M)*b,s[7]=0,s[8]=(p+w)*v,s[9]=(m-M)*v,s[10]=(1-(d+_))*v,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=ss.set(s[0],s[1],s[2]).length();const o=ss.set(s[4],s[5],s[6]).length(),l=ss.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Cn.copy(this);const c=1/a,h=1/o,u=1/l;return Cn.elements[0]*=c,Cn.elements[1]*=c,Cn.elements[2]*=c,Cn.elements[4]*=h,Cn.elements[5]*=h,Cn.elements[6]*=h,Cn.elements[8]*=u,Cn.elements[9]*=u,Cn.elements[10]*=u,t.setFromRotationMatrix(Cn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=zn,l=!1){const c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s);let p,_;if(l)p=r/(a-r),_=a*r/(a-r);else if(o===zn)p=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Mr)p=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=zn,l=!1){const c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s);let p,_;if(l)p=1/(a-r),_=a/(a-r);else if(o===zn)p=-2/(a-r),_=-(a+r)/(a-r);else if(o===Mr)p=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const ss=new G,Cn=new $e,Rp=new G(0,0,0),Cp=new G(1,1,1),Ei=new G,Cr=new G,fn=new G,Fc=new $e,Oc=new yi;class Mi{constructor(e=0,t=0,n=0,s=Mi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Le("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Fc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Fc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Oc.setFromEuler(this),this.setFromQuaternion(Oc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Mi.DEFAULT_ORDER="XYZ";class Ou{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Lp=0;const Bc=new G,rs=new yi,ai=new $e,Lr=new G,$s=new G,Pp=new G,Ip=new yi,Hc=new G(1,0,0),Vc=new G(0,1,0),Gc=new G(0,0,1),Wc={type:"added"},Dp={type:"removed"},as={type:"childadded",child:null},io={type:"childremoved",child:null};class dt extends ns{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Lp++}),this.uuid=ii(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=dt.DEFAULT_UP.clone();const e=new G,t=new Mi,n=new yi,s=new G(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $e},normalMatrix:{value:new Be}}),this.matrix=new $e,this.matrixWorld=new $e,this.matrixAutoUpdate=dt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ou,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return rs.setFromAxisAngle(e,t),this.quaternion.multiply(rs),this}rotateOnWorldAxis(e,t){return rs.setFromAxisAngle(e,t),this.quaternion.premultiply(rs),this}rotateX(e){return this.rotateOnAxis(Hc,e)}rotateY(e){return this.rotateOnAxis(Vc,e)}rotateZ(e){return this.rotateOnAxis(Gc,e)}translateOnAxis(e,t){return Bc.copy(e).applyQuaternion(this.quaternion),this.position.add(Bc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Hc,e)}translateY(e){return this.translateOnAxis(Vc,e)}translateZ(e){return this.translateOnAxis(Gc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Lr.copy(e):Lr.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),$s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt($s,Lr,this.up):ai.lookAt(Lr,$s,this.up),this.quaternion.setFromRotationMatrix(ai),s&&(ai.extractRotation(s.matrixWorld),rs.setFromRotationMatrix(ai),this.quaternion.premultiply(rs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wc),as.child=e,this.dispatchEvent(as),as.child=null):ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Dp),io.child=e,this.dispatchEvent(io),io.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ai.multiply(e.parent.matrixWorld)),e.applyMatrix4(ai),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wc),as.child=e,this.dispatchEvent(as),as.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,e,Pp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,Ip,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}dt.DEFAULT_UP=new G(0,1,0);dt.DEFAULT_MATRIX_AUTO_UPDATE=!0;dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class vt extends dt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Np={type:"move"};class so{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,n),g=this._getHandJoint(c,_);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Np)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new vt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const Bu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wi={h:0,s:0,l:0},Pr={h:0,s:0,l:0};function ro(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Ie{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=qt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,je.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=je.workingColorSpace){return this.r=e,this.g=t,this.b=n,je.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=je.workingColorSpace){if(e=Bl(e,1),t=Je(t,0,1),n=Je(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=ro(a,r,e+1/3),this.g=ro(a,r,e),this.b=ro(a,r,e-1/3)}return je.colorSpaceToWorking(this,s),this}setStyle(e,t=qt){function n(r){r!==void 0&&parseFloat(r)<1&&Le("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Le("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Le("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=qt){const n=Bu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Le("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_i(e.r),this.g=_i(e.g),this.b=_i(e.b),this}copyLinearToSRGB(e){return this.r=bs(e.r),this.g=bs(e.g),this.b=bs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=qt){return je.workingToColorSpace(tn.copy(this),e),Math.round(Je(tn.r*255,0,255))*65536+Math.round(Je(tn.g*255,0,255))*256+Math.round(Je(tn.b*255,0,255))}getHexString(e=qt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=je.workingColorSpace){je.workingToColorSpace(tn.copy(this),t);const n=tn.r,s=tn.g,r=tn.b,a=Math.max(n,s,r),o=Math.min(n,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=je.workingColorSpace){return je.workingToColorSpace(tn.copy(this),t),e.r=tn.r,e.g=tn.g,e.b=tn.b,e}getStyle(e=qt){je.workingToColorSpace(tn.copy(this),e);const t=tn.r,n=tn.g,s=tn.b;return e!==qt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(wi),this.setHSL(wi.h+e,wi.s+t,wi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(wi),e.getHSL(Pr);const n=ur(wi.h,Pr.h,t),s=ur(wi.s,Pr.s,t),r=ur(wi.l,Pr.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const tn=new Ie;Ie.NAMES=Bu;class Up extends dt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mi,this.environmentIntensity=1,this.environmentRotation=new Mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Ln=new G,oi=new G,ao=new G,li=new G,os=new G,ls=new G,$c=new G,oo=new G,lo=new G,co=new G,ho=new pt,uo=new pt,fo=new pt;class Un{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ln.subVectors(e,t),s.cross(Ln);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ln.subVectors(s,t),oi.subVectors(n,t),ao.subVectors(e,t);const a=Ln.dot(Ln),o=Ln.dot(oi),l=Ln.dot(ao),c=oi.dot(oi),h=oi.dot(ao),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,li)===null?!1:li.x>=0&&li.y>=0&&li.x+li.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,li.x),l.addScaledVector(a,li.y),l.addScaledVector(o,li.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return ho.setScalar(0),uo.setScalar(0),fo.setScalar(0),ho.fromBufferAttribute(e,t),uo.fromBufferAttribute(e,n),fo.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ho,r.x),a.addScaledVector(uo,r.y),a.addScaledVector(fo,r.z),a}static isFrontFacing(e,t,n,s){return Ln.subVectors(n,t),oi.subVectors(e,t),Ln.cross(oi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ln.subVectors(this.c,this.b),oi.subVectors(this.a,this.b),Ln.cross(oi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Un.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Un.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Un.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Un.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Un.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let a,o;os.subVectors(s,n),ls.subVectors(r,n),oo.subVectors(e,n);const l=os.dot(oo),c=ls.dot(oo);if(l<=0&&c<=0)return t.copy(n);lo.subVectors(e,s);const h=os.dot(lo),u=ls.dot(lo);if(h>=0&&u<=h)return t.copy(s);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(os,a);co.subVectors(e,r);const f=os.dot(co),p=ls.dot(co);if(p>=0&&f<=p)return t.copy(r);const _=f*c-l*p;if(_<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ls,o);const m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return $c.subVectors(r,s),o=(u-h)/(u-h+(f-p)),t.copy(s).addScaledVector($c,o);const g=1/(m+_+d);return a=_*g,o=d*g,t.copy(n).addScaledVector(os,a).addScaledVector(ls,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Si{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Pn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Pn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Pn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Pn):Pn.fromBufferAttribute(r,a),Pn.applyMatrix4(e.matrixWorld),this.expandByPoint(Pn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ir.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ir.copy(n.boundingBox)),Ir.applyMatrix4(e.matrixWorld),this.union(Ir)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Pn),Pn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Xs),Dr.subVectors(this.max,Xs),cs.subVectors(e.a,Xs),hs.subVectors(e.b,Xs),us.subVectors(e.c,Xs),Ai.subVectors(hs,cs),Ri.subVectors(us,hs),Wi.subVectors(cs,us);let t=[0,-Ai.z,Ai.y,0,-Ri.z,Ri.y,0,-Wi.z,Wi.y,Ai.z,0,-Ai.x,Ri.z,0,-Ri.x,Wi.z,0,-Wi.x,-Ai.y,Ai.x,0,-Ri.y,Ri.x,0,-Wi.y,Wi.x,0];return!po(t,cs,hs,us,Dr)||(t=[1,0,0,0,1,0,0,0,1],!po(t,cs,hs,us,Dr))?!1:(Nr.crossVectors(Ai,Ri),t=[Nr.x,Nr.y,Nr.z],po(t,cs,hs,us,Dr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Pn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ci),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ci=[new G,new G,new G,new G,new G,new G,new G,new G],Pn=new G,Ir=new Si,cs=new G,hs=new G,us=new G,Ai=new G,Ri=new G,Wi=new G,Xs=new G,Dr=new G,Nr=new G,$i=new G;function po(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){$i.fromArray(i,r);const o=s.x*Math.abs($i.x)+s.y*Math.abs($i.y)+s.z*Math.abs($i.z),l=e.dot($i),c=t.dot($i),h=n.dot($i);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const It=new G,Ur=new Ye;let zp=0;class Nt extends ns{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Uu,this.updateRanges=[],this.gpuType=vn,this.version=0,this._normalizationScale=e!==void 0?za(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ur.fromBufferAttribute(this,t),Ur.applyMatrix3(e),this.setXY(t,Ur.x,Ur.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix3(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyMatrix4(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.applyNormalMatrix(e),this.setXYZ(t,It.x,It.y,It.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)It.fromBufferAttribute(this,t),It.transformDirection(e),this.setXYZ(t,It.x,It.y,It.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Hl(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Vl(e,this.array)}}class Hu extends Nt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Vu extends Nt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class cn extends Nt{constructor(e,t,n){super(new Float32Array(e),t,n)}}const kp=new Si,qs=new G,mo=new G;class si{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):kp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qs.subVectors(e,this.center);const t=qs.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(qs,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(mo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qs.copy(e.center).add(mo)),this.expandByPoint(qs.copy(e.center).sub(mo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Fp=0;const Mn=new $e,go=new dt,ds=new G,pn=new Si,Zs=new Si,Gt=new G;class nn extends ns{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=ii(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(tp(e)?Vu:Hu)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Be().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Mn.makeRotationFromQuaternion(e),this.applyMatrix4(Mn),this}rotateX(e){return Mn.makeRotationX(e),this.applyMatrix4(Mn),this}rotateY(e){return Mn.makeRotationY(e),this.applyMatrix4(Mn),this}rotateZ(e){return Mn.makeRotationZ(e),this.applyMatrix4(Mn),this}translate(e,t,n){return Mn.makeTranslation(e,t,n),this.applyMatrix4(Mn),this}scale(e,t,n){return Mn.makeScale(e,t,n),this.applyMatrix4(Mn),this}lookAt(e){return go.lookAt(e),go.updateMatrix(),this.applyMatrix4(go.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ds).negate(),this.translate(ds.x,ds.y,ds.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new cn(n,3))}else{const n=Math.min(e.length,t.count);for(let s=0;s<n;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Le("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Si);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];pn.setFromBufferAttribute(r),this.morphTargetsRelative?(Gt.addVectors(this.boundingBox.min,pn.min),this.boundingBox.expandByPoint(Gt),Gt.addVectors(this.boundingBox.max,pn.max),this.boundingBox.expandByPoint(Gt)):(this.boundingBox.expandByPoint(pn.min),this.boundingBox.expandByPoint(pn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new si);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){const n=this.boundingSphere.center;if(pn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Zs.setFromBufferAttribute(o),this.morphTargetsRelative?(Gt.addVectors(pn.min,Zs.min),pn.expandByPoint(Gt),Gt.addVectors(pn.max,Zs.max),pn.expandByPoint(Gt)):(pn.expandByPoint(Zs.min),pn.expandByPoint(Zs.max))}pn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Gt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Gt));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Gt.fromBufferAttribute(o,c),l&&(ds.fromBufferAttribute(e,c),Gt.add(ds)),s=Math.max(s,n.distanceToSquared(Gt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Nt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(n.count);for(let F=0;F<n.count;F++)o[F]=new G,l[F]=new G;const h=new G,u=new G,d=new G,f=new Ye,p=new Ye,_=new Ye,m=new G,g=new G;function M(F,I,O){c[F]=c[I]=c[O]=1,h.fromBufferAttribute(n,F),u.fromBufferAttribute(n,I),d.fromBufferAttribute(n,O),f.fromBufferAttribute(r,F),p.fromBufferAttribute(r,I),_.fromBufferAttribute(r,O),u.sub(h),d.sub(h),p.sub(f),_.sub(f);const W=1/(p.x*_.y-_.x*p.y);isFinite(W)&&(m.copy(u).multiplyScalar(_.y).addScaledVector(d,-p.y).multiplyScalar(W),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(W),o[F].add(m),o[I].add(m),o[O].add(m),l[F].add(g),l[I].add(g),l[O].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let F=0,I=w.length;F<I;++F){const O=w[F],W=O.start,j=O.count;for(let y=W,C=W+j;y<C;y+=3)M(e.getX(y+0),e.getX(y+1),e.getX(y+2))}const T=new G,R=new G,b=new G,v=new G;function E(F){b.fromBufferAttribute(s,F),v.copy(b);const I=o[F];T.copy(I),T.sub(b.multiplyScalar(b.dot(I))).normalize(),R.crossVectors(v,I);const W=R.dot(l[F])<0?-1:1;a.setXYZW(F,T.x,T.y,T.z,W)}for(let F=0,I=n.count;F<I;++F)c[F]&&E(F);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Nt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const s=new G,r=new G,a=new G,o=new G,l=new G,c=new G,h=new G,u=new G;if(e)for(let d=0,f=e.count;d<f;d+=3){const p=e.getX(d+0),_=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Gt.fromBufferAttribute(e,t),Gt.normalize(),e.setXYZ(t,Gt.x,Gt.y,Gt.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let f=0,p=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let g=0;g<h;g++)d[p++]=c[f++]}return new Nt(d,h,u)}if(this.index===null)return Le("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new nn,n=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,n);t.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=e(d,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone());const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(t))}const r=e.morphAttributes;for(const c in r){const h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Op{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Uu,this.updateRanges=[],this.version=0,this.uuid=ii()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Xc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);const n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const t=Xc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}}function Xc(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ii()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}const rn=new G;class Wl{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?za(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyMatrix4(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.applyNormalMatrix(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)rn.fromBufferAttribute(this,t),rn.transformDirection(e),this.setXYZ(t,rn.x,rn.y,rn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){xa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Nt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Wl(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){xa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Hl(e,this.data.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Vl(e,this.data.array)}}const vo=new G,Bp=new G,Hp=new Be;class Pi{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=vo.subVectors(n,t).cross(Bp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){const s=e.delta(vo),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||Hp.getNormalMatrix(e),s=this.coplanarPoint(vo).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Vp=0;class Bn extends ns{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=ii(),this.name="",this.type="Material",this.blending=cr,this.side=ki,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=pu,this.blendDst=mu,this.blendEquation=vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ja,this.stencilZFail=Ja,this.stencilZPass=Ja,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){Le(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){Le(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ie().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Pi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ye().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ye().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const hi=new G,_o=new G,zr=new G,kr=new G;class ka{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=hi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hi.copy(this.origin).addScaledVector(this.direction,t),hi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){_o.copy(e).add(t).multiplyScalar(.5),zr.copy(t).sub(e).normalize(),kr.copy(this.origin).sub(_o);const r=e.distanceTo(t)*.5,a=-this.direction.dot(zr),o=kr.dot(this.direction),l=-kr.dot(zr),c=kr.lengthSq(),h=Math.abs(1-a*a);let u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){const _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(_o).addScaledVector(zr,d),f}intersectSphere(e,t){if(e.radius<0)return null;hi.subVectors(e.center,this.origin);const n=hi.dot(this.direction),s=hi.dot(hi)-n*n,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,hi)!==null}intersectTriangle(e,t,n,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,_=t.y-a.y,m=t.z-a.z,g=n.x-a.x,M=n.y-a.y,w=n.z-a.z,T=Math.abs(l),R=Math.abs(c),b=Math.abs(h);let v,E,F,I,O,W,j,y,C,z,k,V;if(T>=R&&T>=b?(F=l,W=u,C=p,V=g,l>=0?(v=c,E=h,I=d,O=f,j=_,y=m,z=M,k=w):(v=h,E=c,I=f,O=d,j=m,y=_,z=w,k=M)):R>=b?(F=c,W=d,C=_,V=M,c>=0?(v=h,E=l,I=f,O=u,j=m,y=p,z=w,k=g):(v=l,E=h,I=u,O=f,j=p,y=m,z=g,k=w)):(F=h,W=f,C=m,V=w,h>=0?(v=l,E=c,I=u,O=d,j=p,y=_,z=g,k=M):(v=c,E=l,I=d,O=u,j=_,y=p,z=M,k=g)),F===0)return null;const P=v/F,N=E/F,H=1/F,se=I-P*W,Z=O-N*W,D=j-P*C,K=y-N*C,re=z-P*V,oe=k-N*V,ie=re*K-oe*D,be=se*oe-Z*re,Ae=D*Z-K*se;if(s){if(ie<0||be<0||Ae<0)return null}else if((ie<0||be<0||Ae<0)&&(ie>0||be>0||Ae>0))return null;const xe=ie+be+Ae;if(xe===0)return null;const ke=H*(ie*W+be*C+Ae*V);return(xe>0?ke<0:ke>0)?null:this.at(ke/xe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ji extends Bn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.combine=Dl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const qc=new $e,Xi=new ka,Fr=new si,Zc=new G,Or=new G,Br=new G,Hr=new G,Mo=new G,Vr=new G,Kc=new G,Gr=new G;class Ct extends dt{constructor(e=new nn,t=new Ji){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){Vr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(Mo.fromBufferAttribute(u,e),a?Vr.addScaledVector(Mo,h):Vr.addScaledVector(Mo.sub(t),h))}t.add(Vr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fr.copy(n.boundingSphere),Fr.applyMatrix4(r),Xi.copy(e.ray).recast(e.near),!(Fr.containsPoint(Xi.origin)===!1&&(Xi.intersectSphere(Fr,Zc)===null||Xi.origin.distanceToSquared(Zc)>(e.far-e.near)**2))&&(qc.copy(r).invert(),Xi.copy(e.ray).applyMatrix4(qc),!(n.boundingBox!==null&&Xi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Xi)))}_computeIntersections(e,t,n){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){const m=d[p],g=a[m.materialIndex],M=Math.max(m.start,f.start),w=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let T=M,R=w;T<R;T+=3){const b=o.getX(T),v=o.getX(T+1),E=o.getX(T+2);s=Wr(this,g,e,n,c,h,u,b,v,E),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const p=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){const M=o.getX(m),w=o.getX(m+1),T=o.getX(m+2);s=Wr(this,a,e,n,c,h,u,M,w,T),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,_=d.length;p<_;p++){const m=d[p],g=a[m.materialIndex],M=Math.max(m.start,f.start),w=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let T=M,R=w;T<R;T+=3){const b=T,v=T+1,E=T+2;s=Wr(this,g,e,n,c,h,u,b,v,E),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const p=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=p,g=_;m<g;m+=3){const M=m,w=m+1,T=m+2;s=Wr(this,a,e,n,c,h,u,M,w,T),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function Gp(i,e,t,n,s,r,a,o){let l;if(e.side===dn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===ki,o),l===null)return null;Gr.copy(o),Gr.applyMatrix4(i.matrixWorld);const c=t.ray.origin.distanceTo(Gr);return c<t.near||c>t.far?null:{distance:c,point:Gr.clone(),object:i}}function Wr(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Or),i.getVertexPosition(l,Br),i.getVertexPosition(c,Hr);const h=Gp(i,e,t,n,Or,Br,Hr,Kc);if(h){const u=new G;Un.getBarycoord(Kc,Or,Br,Hr,u),s&&(h.uv=Un.getInterpolatedAttribute(s,o,l,c,u,new Ye)),r&&(h.uv1=Un.getInterpolatedAttribute(r,o,l,c,u,new Ye)),a&&(h.normal=Un.getInterpolatedAttribute(a,o,l,c,u,new G),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new G,materialIndex:0};Un.getNormal(Or,Br,Hr,d.normal),h.face=d,h.barycoord=u}return h}const Ks=new pt,Yc=new pt,jc=new pt,Wp=new pt,Jc=new $e,$r=new G,xo=new si,Qc=new $e,yo=new ka;class $p extends Ct{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ac,this.bindMatrix=new $e,this.bindMatrixInverse=new $e,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Si),this.boundingBox.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,$r),this.boundingBox.expandByPoint($r)}computeBoundingSphere(){const e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new si),this.boundingSphere.makeEmpty();const t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,$r),this.boundingSphere.expandByPoint($r)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}raycast(e,t){const n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xo.copy(this.boundingSphere),xo.applyMatrix4(s),e.ray.intersectsSphere(xo)!==!1&&(Qc.copy(s).invert(),yo.copy(e.ray).applyMatrix4(Qc),!(this.boundingBox!==null&&yo.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,yo)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const e=new pt,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);const r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ac?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Wf?this.bindMatrixInverse.copy(this.bindMatrix).invert():Le("SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){const n=this.skeleton,s=this.geometry;Yc.fromBufferAttribute(s.attributes.skinIndex,e),jc.fromBufferAttribute(s.attributes.skinWeight,e),t.isVector4?(Ks.copy(t),t.set(0,0,0,0)):(Ks.set(t.x,t.y,t.z,1),t.set(0,0,0)),Ks.applyMatrix4(this.bindMatrix);for(let r=0;r<4;r++){const a=jc.getComponent(r);if(a!==0){const o=Yc.getComponent(r);Jc.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),t.addScaledVector(Wp.copy(Ks).applyMatrix4(Jc),a)}}return t.isVector4&&(t.w=Ks.w),t.applyMatrix4(this.bindMatrixInverse)}}class Gu extends dt{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Fa extends $t{constructor(e=null,t=1,n=1,s,r,a,o,l,c=kt,h=kt,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const eh=new $e,Xp=new $e;class $l{constructor(e=[],t=[]){this.uuid=ii(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){const e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){Le("Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new $e)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){const n=new $e;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){const n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){const o=e[r]?e[r].matrixWorld:Xp;eh.multiplyMatrices(o,t[r]),eh.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new $l(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);const t=new Float32Array(e*e*4);t.set(this.boneMatrices);const n=new Fa(t,e,e,wn,vn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){const s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){const r=e.bones[n];let a=t[r];a===void 0&&(Le("Skeleton: No bone found with UUID:",r),a=new Gu),this.bones.push(a),this.boneInverses.push(new $e().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){const e={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;const t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){const a=t[s];e.bones.push(a.uuid);const o=n[s];e.boneInverses.push(o.toArray())}return e}}class ya extends Nt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const fs=new $e,th=new $e,Xr=[],nh=new Si,qp=new $e,Ys=new Ct,js=new si;class ts extends Ct{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ya(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,qp)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Si),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fs),nh.copy(e.boundingBox).applyMatrix4(fs),this.boundingBox.union(nh)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new si),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,fs),js.copy(e.boundingSphere).applyMatrix4(fs),this.boundingSphere.union(js)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=e*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(e,t){const n=this.matrixWorld,s=this.count;if(Ys.geometry=this.geometry,Ys.material=this.material,Ys.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),js.copy(this.boundingSphere),js.applyMatrix4(n),e.ray.intersectsSphere(js)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,fs),th.multiplyMatrices(n,fs),Ys.matrixWorld=th,Ys.raycast(e,Xr);for(let a=0,o=Xr.length;a<o;a++){const l=Xr[a];l.instanceId=r,l.object=this,t.push(l)}Xr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new ya(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Fa(new Float32Array(s*this.count),s,this.count,Ua,vn));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<n.length;c++)a+=n[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const qi=new si,Zp=new Ye(.5,.5),qr=new G;class yr{constructor(e=new Pi,t=new Pi,n=new Pi,s=new Pi,r=new Pi,a=new Pi){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=zn,n=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],_=r[9],m=r[10],g=r[11],M=r[12],w=r[13],T=r[14],R=r[15];if(s[0].setComponents(c-a,f-h,g-p,R-M).normalize(),s[1].setComponents(c+a,f+h,g+p,R+M).normalize(),s[2].setComponents(c+o,f+u,g+_,R+w).normalize(),s[3].setComponents(c-o,f-u,g-_,R-w).normalize(),n)s[4].setComponents(l,d,m,T).normalize(),s[5].setComponents(c-l,f-d,g-m,R-T).normalize();else if(s[4].setComponents(c-l,f-d,g-m,R-T).normalize(),t===zn)s[5].setComponents(c+l,f+d,g+m,R+T).normalize();else if(t===Mr)s[5].setComponents(l,d,m,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qi)}intersectsSprite(e){qi.center.set(0,0,0);const t=Zp.distanceTo(e.center);return qi.radius=.7071067811865476+t,qi.applyMatrix4(e.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(qr.x=s.normal.x>0?e.max.x:e.min.x,qr.y=s.normal.y>0?e.max.y:e.min.y,qr.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(qr)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const ih=new $e;class Xl{constructor(){this.coordinateSystem=zn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];ih.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new yr),n[s].setFromProjectionMatrix(ih,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new yr),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new Xl().copy(this)}}class ql extends Bn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ie(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Sa=new G,ba=new G,sh=new $e,Js=new ka,Zr=new si,So=new G,rh=new G;class Zl extends dt{constructor(e=new nn,t=new ql){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Sa.fromBufferAttribute(t,s-1),ba.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Sa.distanceTo(ba);e.setAttribute("lineDistance",new cn(n,1))}else Le("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zr.copy(n.boundingSphere),Zr.applyMatrix4(s),Zr.radius+=r,e.ray.intersectsSphere(Zr)===!1)return;sh.copy(s).invert(),Js.copy(e.ray).applyMatrix4(sh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let _=f,m=p-1;_<m;_+=c){const g=h.getX(_),M=h.getX(_+1),w=Kr(this,e,Js,l,g,M,_);w&&t.push(w)}if(this.isLineLoop){const _=h.getX(p-1),m=h.getX(f),g=Kr(this,e,Js,l,_,m,p-1);g&&t.push(g)}}else{const f=Math.max(0,a.start),p=Math.min(d.count,a.start+a.count);for(let _=f,m=p-1;_<m;_+=c){const g=Kr(this,e,Js,l,_,_+1,_);g&&t.push(g)}if(this.isLineLoop){const _=Kr(this,e,Js,l,p-1,f,p-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Kr(i,e,t,n,s,r,a){const o=i.geometry.attributes.position;if(Sa.fromBufferAttribute(o,s),ba.fromBufferAttribute(o,r),t.distanceSqToSegment(Sa,ba,So,rh)>n)return;So.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(So);if(!(c<e.near||c>e.far))return{distance:c,point:rh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}const ah=new G,oh=new G;class Wu extends Zl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)ah.fromBufferAttribute(t,s),oh.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+ah.distanceTo(oh);e.setAttribute("lineDistance",new cn(n,1))}else Le("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Kp extends Zl{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}}class $u extends Bn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ie(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const lh=new $e,vl=new ka,Yr=new si,jr=new G;class Yp extends dt{constructor(e=new nn,t=new $u){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yr.copy(n.boundingSphere),Yr.applyMatrix4(s),Yr.radius+=r,e.ray.intersectsSphere(Yr)===!1)return;lh.copy(s).invert(),vl.copy(e.ray).applyMatrix4(lh);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){const d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let p=d,_=f;p<_;p++){const m=c.getX(p);jr.fromBufferAttribute(u,m),ch(jr,m,l,s,e,t,this)}}else{const d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let p=d,_=f;p<_;p++)jr.fromBufferAttribute(u,p),ch(jr,p,l,s,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function ch(i,e,t,n,s,r,a){const o=vl.distanceSqToPoint(i);if(o<t){const l=new G;vl.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Xu extends $t{constructor(e=[],t=Rs,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Is extends $t{constructor(e,t,n=ei,s,r,a,o=kt,l=kt,c,h=Fi,u=1){if(h!==Fi&&h!==Ui)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Gl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class qu extends Is{constructor(e,t=ei,n=Rs,s,r,a=kt,o=kt,l,c=Fi){const h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Zu extends $t{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class An extends nn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let d=0,f=0;p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new cn(c,3)),this.setAttribute("normal",new cn(h,3)),this.setAttribute("uv",new cn(u,2));function p(_,m,g,M,w,T,R,b,v,E,F){const I=T/v,O=R/E,W=T/2,j=R/2,y=b/2,C=v+1,z=E+1;let k=0,V=0;const P=new G;for(let N=0;N<z;N++){const H=N*O-j;for(let se=0;se<C;se++){const Z=se*I-W;P[_]=Z*M,P[m]=H*w,P[g]=y,c.push(P.x,P.y,P.z),P[_]=0,P[m]=0,P[g]=b>0?1:-1,h.push(P.x,P.y,P.z),u.push(se/v),u.push(1-N/E),k+=1}}for(let N=0;N<E;N++)for(let H=0;H<v;H++){const se=d+H+C*N,Z=d+H+C*(N+1),D=d+(H+1)+C*(N+1),K=d+(H+1)+C*N;l.push(se,Z,K),l.push(Z,D,K),V+=6}o.addGroup(f,V,F),f+=V,d+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new An(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Ds extends nn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,f=[],p=[],_=[],m=[];for(let g=0;g<h;g++){const M=g*d-a;for(let w=0;w<c;w++){const T=w*u-r;p.push(T,-M,0),_.push(0,0,1),m.push(w/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let M=0;M<o;M++){const w=M+c*g,T=M+c*(g+1),R=M+1+c*(g+1),b=M+1+c*g;f.push(w,T,b),f.push(T,R,b)}this.setIndex(f),this.setAttribute("position",new cn(p,3)),this.setAttribute("normal",new cn(_,3)),this.setAttribute("uv",new cn(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ds(e.width,e.height,e.widthSegments,e.heightSegments)}}function Ns(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];if(hh(s))s.isRenderTargetTexture?(Le("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(hh(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function an(i){const e={};for(let t=0;t<i.length;t++){const n=Ns(i[t]);for(const s in n)e[s]=n[s]}return e}function hh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function jp(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Ku(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:je.workingColorSpace}const Jp={clone:Ns,merge:an};var Qp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,em=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class xi extends Bn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Qp,this.fragmentShader=em,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ns(e.uniforms),this.uniformsGroups=jp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const n in e.uniforms){const s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ie().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ye().fromArray(s.value);break;case"v3":this.uniforms[n].value=new G().fromArray(s.value);break;case"v4":this.uniforms[n].value=new pt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Be().fromArray(s.value);break;case"m4":this.uniforms[n].value=new $e().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class tm extends xi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Kl extends Bn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ie(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_a,this.normalScale=new Ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Vn extends Kl{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ye(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Je(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ie(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ie(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ie(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Ss('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Ss('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class ir extends Bn{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ie(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=_a,this.normalScale=new Ye(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mi,this.combine=Dl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class nm extends Bn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class im extends Bn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}function Ii(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function sr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}function sm(i){function e(s,r){return i[s]-i[r]}const t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function uh(i,e,t){const n=i.length,s=new i.constructor(n);for(let r=0,a=0;a!==n;++r){const o=t[r]*e;for(let l=0;l!==e;++l)s[a++]=i[o+l]}return s}function rm(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(e.push(r.time),t.push(...a)),r=i[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do a=r[n],a!==void 0&&(e.push(r.time),t.push(a)),r=i[s++];while(r!==void 0)}class ks{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){const t=this.parameterPositions;let n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){const o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){const o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}}class am extends ks{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cc,endingEnd:Cc}}intervalChanged_(e,t,n){const s=this.parameterPositions;let r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Lc:r=e,o=2*t-n;break;case Pc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Lc:a=e,l=2*n-t;break;case Pc:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}const c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),_=p*p,m=_*p,g=-d*m+2*d*_-d*p,M=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*p+1,w=(-1-f)*m+(1.5+f)*_+.5*p,T=f*m-f*_;for(let R=0;R!==o;++R)r[R]=g*a[h+R]+M*a[c+R]+w*a[l+R]+T*a[u+R];return r}}class om extends ks{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}}class lm extends ks{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}}class cm extends ks{interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){const p=(n-t)/(s-t),_=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*_+a[l+m]*p;return r}const d=o*2,f=e-1;for(let p=0;p!==o;++p){const _=a[c+p],m=a[l+p],g=f*d+p*2,M=u[g],w=u[g+1],T=e*d+p*2,R=h[T],b=h[T+1],v=um(n,t,M,R,s);r[p]=Yu(v,_,w,b,m)}return r}}function Yu(i,e,t,n,s){const r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function hm(i,e,t,n,s){const r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function um(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){const o=Yu(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;const l=hm(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}class Gn{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ii(t,this.TimeBufferType),this.values=Ii(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){const t=e.constructor;let n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ii(e.times,Array),values:Ii(e.values,Array)};const s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),sr(e.settings)&&(n.settings={inTangents:Ii(e.settings.inTangents,Array),outTangents:Ii(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new lm(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new om(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new am(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){const t=new cm(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case vr:t=this.InterpolantFactoryMethodDiscrete;break;case _r:t=this.InterpolantFactoryMethodLinear;break;case ja:t=this.InterpolantFactoryMethodSmooth;break;case Rc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Le("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vr;case this.InterpolantFactoryMethodLinear:return _r;case this.InterpolantFactoryMethodSmooth:return ja;case this.InterpolantFactoryMethodBezier:return Rc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;sr(this.settings)&&(dh(this.settings.inTangents,e),dh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){const t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;sr(this.settings)&&(fh(this.settings.inTangents,e),fh(this.settings.outTangents,e))}return this}trim(e,t){const n=this.times,s=n.length;let r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0;const t=this.getValueSize();t-Math.floor(t)!==0&&(ze("KeyframeTrack: Invalid value size in track.",this),e=!1);const n=this.times,s=this.values,r=n.length;r===0&&(ze("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){const l=n[o];if(typeof l=="number"&&isNaN(l)){ze("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){ze("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&np(s))for(let o=0,l=s.length;o!==l;++o){const c=s[o];if(isNaN(c)){ze("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){const e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ja,r=e.length-1;let a=1;for(let o=1;o<r;++o){let l=!1;const c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{const u=o*n,d=u-n,f=u+n;for(let p=0;p!==n;++p){const _=t[u+p];if(_!==t[d+p]||_!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];const u=o*n,d=a*n;for(let f=0;f!==n;++f)t[d+f]=t[u+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){const e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,sr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}}function dh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function fh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Gn.prototype.ValueTypeName="";Gn.prototype.TimeBufferType=Float32Array;Gn.prototype.ValueBufferType=Float32Array;Gn.prototype.DefaultInterpolation=_r;class Fs extends Gn{constructor(e,t,n){super(e,t,n)}}Fs.prototype.ValueTypeName="bool";Fs.prototype.ValueBufferType=Array;Fs.prototype.DefaultInterpolation=vr;Fs.prototype.InterpolantFactoryMethodLinear=void 0;Fs.prototype.InterpolantFactoryMethodSmooth=void 0;class ju extends Gn{constructor(e,t,n,s){super(e,t,n,s)}}ju.prototype.ValueTypeName="color";class Sr extends Gn{constructor(e,t,n,s){super(e,t,n,s)}}Sr.prototype.ValueTypeName="number";class dm extends ks{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t);let c=e*o;for(let h=c+o;c!==h;c+=4)yi.slerpFlat(r,0,a,c-o,a,c,l);return r}}class br extends Gn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new dm(this.times,this.values,this.getValueSize(),e)}}br.prototype.ValueTypeName="quaternion";br.prototype.InterpolantFactoryMethodSmooth=void 0;class Os extends Gn{constructor(e,t,n){super(e,t,n)}}Os.prototype.ValueTypeName="string";Os.prototype.ValueBufferType=Array;Os.prototype.DefaultInterpolation=vr;Os.prototype.InterpolantFactoryMethodLinear=void 0;Os.prototype.InterpolantFactoryMethodSmooth=void 0;class Ta extends Gn{constructor(e,t,n,s){super(e,t,n,s)}}Ta.prototype.ValueTypeName="vector";class fm{constructor(e="",t=-1,n=[],s=$f){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=ii(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){const t=[],n=e.tracks,s=1/(e.fps||1);for(let a=0,o=n.length;a!==o;++a)t.push(mm(n[a]).scale(s));const r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r.userData=JSON.parse(e.userData||"{}"),r}static toJSON(e){const t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let r=0,a=n.length;r!==a;++r)t.push(Gn.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){const r=t.length,a=[];for(let o=0;o<r;o++){let l=[],c=[];l.push((o+r-1)%r,o,(o+1)%r),c.push(0,1,0);const h=sm(l);l=uh(l,1,h),c=uh(c,1,h),!s&&l[0]===0&&(l.push(r),c.push(c[0])),a.push(new Sr(".morphTargetInfluences["+t[o].name+"]",l,c).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){const s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){const s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,l=e.length;o<l;o++){const c=e[o],h=c.name.match(r);if(h&&h.length>1){const u=h[1];let d=s[u];d||(s[u]=d=[]),d.push(c)}}const a=[];for(const o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,n));return a}resetDuration(){const e=this.tracks;let t=0;for(let n=0,s=e.length;n!==s;++n){const r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){const e=[];for(let n=0;n<this.tracks.length;n++)e.push(this.tracks[n].clone());const t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}}function pm(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Sr;case"vector":case"vector2":case"vector3":case"vector4":return Ta;case"color":return ju;case"quaternion":return br;case"bool":case"boolean":return Fs;case"string":return Os}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function mm(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const e=pm(i.type);if(i.times===void 0){const n=[],s=[];rm(i.keys,n,s,"value"),i.times=n,i.values=s}let t;return e.parse!==void 0?t=e.parse(i):t=new e(i.name,i.times,i.values,i.interpolation),sr(i.settings)&&(t.settings={inTangents:Ii(i.settings.inTangents,Float32Array),outTangents:Ii(i.settings.outTangents,Float32Array)}),t}const pi={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(ph(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!ph(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function ph(i){try{const e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class gm{constructor(e,t,n){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const vm=new gm;class Bs{constructor(e){this.manager=e!==void 0?e:vm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Bs.DEFAULT_MATERIAL_NAME="__DEFAULT";const ui={};class _m extends Error{constructor(e,t){super(e),this.response=t}}class Ju extends Bs{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=pi.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0);return}if(ui[e]!==void 0){ui[e].push({onLoad:t,onProgress:n,onError:s});return}ui[e]=[],ui[e].push({onLoad:t,onProgress:n,onError:s});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Le("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=ui[e],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,p=f!==0;let _=0;const m=new ReadableStream({start(g){M();function M(){u.read().then(({done:w,value:T})=>{if(w)g.close();else{_+=T.byteLength;const R=new ProgressEvent("progress",{lengthComputable:p,loaded:_,total:f});for(let b=0,v=h.length;b<v;b++){const E=h[b];E.onProgress&&E.onProgress(R)}g.enqueue(T),M()}},w=>{g.error(w)})}}});return new Response(m)}else throw new _m(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(p=>f.decode(p))}}}).then(c=>{pi.add(`file:${e}`,c);const h=ui[e];delete ui[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{const h=ui[e];if(h===void 0)throw this.manager.itemError(e),c;delete ui[e];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const ps=new WeakMap;class Mm extends Bs{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=pi.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);else{let u=ps.get(a);u===void 0&&(u=[],ps.set(a,u)),u.push({onLoad:t,onError:s})}return a}const o=xr("img");function l(){h(),t&&t(this);const u=ps.get(this)||[];for(let d=0;d<u.length;d++){const f=u[d];f.onLoad&&f.onLoad(this)}ps.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),pi.remove(`image:${e}`);const d=ps.get(this)||[];for(let f=0;f<d.length;f++){const p=d[f];p.onError&&p.onError(u)}ps.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),pi.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class xm extends Bs{constructor(e){super(e)}load(e,t,n,s){const r=new $t,a=new Mm(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}}class Oa extends dt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ie(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class ym extends Oa{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(dt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ie(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const bo=new $e,mh=new G,gh=new G;class Yl{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ye(512,512),this.mapType=gn,this.map=null,this.mapPass=null,this.matrix=new $e,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yr,this._frameExtents=new Ye(1,1),this._viewportCount=1,this._viewports=[new pt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;mh.setFromMatrixPosition(e.matrixWorld),t.position.copy(mh),gh.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(gh),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){bo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(bo,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Mr||e.reversedDepth?t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(bo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Jr=new G,Qr=new yi,Wn=new G;class Qu extends dt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $e,this.projectionMatrix=new $e,this.projectionMatrixInverse=new $e,this.coordinateSystem=zn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Jr,Qr,Wn),Wn.x===1&&Wn.y===1&&Wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jr,Qr,Wn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Jr,Qr,Wn),Wn.x===1&&Wn.y===1&&Wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Jr,Qr,Wn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Ci=new G,vh=new Ye,_h=new Ye;class mn extends Qu{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ps*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(hr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ps*2*Math.atan(Math.tan(hr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ci.x,Ci.y).multiplyScalar(-e/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ci.x,Ci.y).multiplyScalar(-e/Ci.z)}getViewSize(e,t){return this.getViewBounds(e,vh,_h),t.subVectors(_h,vh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(hr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Sm extends Yl{constructor(){super(new mn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){const t=this.camera,n=Ps*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height*this.aspect,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){const e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}}class bm extends Oa{constructor(e,t,n=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(dt.DEFAULT_UP),this.updateMatrix(),this.target=new dt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new Sm}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}}class Tm extends Yl{constructor(){super(new mn(90,1,.5,500)),this.isPointLightShadow=!0}}class ed extends Oa{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Tm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class Ba extends Qu{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class Em extends Yl{constructor(){super(new Ba(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class td extends Oa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(dt.DEFAULT_UP),this.updateMatrix(),this.target=new dt,this.shadow=new Em}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class dr{static extractUrlBase(e){const t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}}const To=new WeakMap;class wm extends Bs{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&Le("ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&Le("ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=pi.get(`image-bitmap:${e}`);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(c=>{To.has(a)===!0?(s&&s(To.get(a)),r.manager.itemError(e),r.manager.itemEnd(e)):(t&&t(c),r.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0);return}const o={};o.credentials=this.withCredentials||this.crossOrigin!=="anonymous"?"include":"same-origin",o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;const l=fetch(e,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign({},r.options,{colorSpaceConversion:"none"}))}).then(function(c){return pi.add(`image-bitmap:${e}`,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){s&&s(c),To.set(l,c),pi.remove(`image-bitmap:${e}`),r.manager.itemError(e),r.manager.itemEnd(e)});pi.add(`image-bitmap:${e}`,l),r.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const ms=-90,gs=1;class _l extends dt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new mn(ms,gs,e,t);s.layers=this.layers,this.add(s);const r=new mn(ms,gs,e,t);r.layers=this.layers,this.add(r);const a=new mn(ms,gs,e,t);a.layers=this.layers,this.add(a);const o=new mn(ms,gs,e,t);o.layers=this.layers,this.add(o);const l=new mn(ms,gs,e,t);l.layers=this.layers,this.add(l);const c=new mn(ms,gs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(const c of t)this.remove(c);if(e===zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Mr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}}class Am extends mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class Rm{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Cm.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function Cm(){this._document.hidden===!1&&this.reset()}const jl="\\[\\]\\.:\\/",Lm=new RegExp("["+jl+"]","g"),Jl="[^"+jl+"]",Pm="[^"+jl.replace("\\.","")+"]",Im=/((?:WC+[\/:])*)/.source.replace("WC",Jl),Dm=/(WCOD+)?/.source.replace("WCOD",Pm),Nm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jl),Um=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jl),zm=new RegExp("^"+Im+Dm+Nm+Um+"$"),km=["material","materials","bones","map"];class Fm{constructor(e,t,n){const s=n||ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();const n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){const n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){const e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}}class ct{constructor(e,t,n){this.path=t,this.parsedPath=n||ct.parseTrackName(t),this.node=ct.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new ct.Composite(e,t,n):new ct(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Lm,"")}static parseTrackName(e){const t=zm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);const n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){const r=n.nodeName.substring(s+1);km.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){const n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===t||o.uuid===t)return o;const l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){const n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node;const t=this.parsedPath,n=t.objectName,s=t.propertyName;let r=t.propertyIndex;if(e||(e=ct.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Le("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ze("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ze("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}const a=e[s];if(a===void 0){const c=t.nodeName;ze("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ct.Composite=Fm;ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ct.prototype.GetterByBindingType=[ct.prototype._getValue_direct,ct.prototype._getValue_array,ct.prototype._getValue_arrayElement,ct.prototype._getValue_toArray];ct.prototype.SetterByBindingTypeAndVersioning=[[ct.prototype._setValue_direct,ct.prototype._setValue_direct_setNeedsUpdate,ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_array,ct.prototype._setValue_array_setNeedsUpdate,ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_arrayElement,ct.prototype._setValue_arrayElement_setNeedsUpdate,ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ct.prototype._setValue_fromArray,ct.prototype._setValue_fromArray_setNeedsUpdate,ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];function Mh(i,e,t,n){const s=Om(n);switch(t){case Cu:return i*e;case Ua:return i*e/s.components*s.byteLength;case kl:return i*e/s.components*s.byteLength;case es:return i*e*2/s.components*s.byteLength;case Fl:return i*e*2/s.components*s.byteLength;case Lu:return i*e*3/s.components*s.byteLength;case wn:return i*e*4/s.components*s.byteLength;case Ol:return i*e*4/s.components*s.byteLength;case la:case ca:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ha:case ua:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ho:case Go:return Math.max(i,16)*Math.max(e,8)/4;case Bo:case Vo:return Math.max(i,8)*Math.max(e,8)/2;case Wo:case $o:case qo:case Zo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xo:case ga:case Ko:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case jo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Jo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Qo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case el:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case tl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case nl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case il:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case sl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case rl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case al:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ol:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ll:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case cl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case hl:case ul:case dl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case fl:case pl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case va:case ml:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Om(i){switch(i){case gn:case Eu:return{byteLength:1,components:1};case gr:case wu:case ti:return{byteLength:2,components:1};case Ul:case zl:return{byteLength:2,components:4};case ei:case Nl:case vn:return{byteLength:4,components:1};case Au:case Ru:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Il}}));typeof window<"u"&&(window.__THREE__?Le("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Il);function nd(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Bm(i){const e=new WeakMap;function t(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){const h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,p)=>f.start-p.start);let d=0;for(let f=1;f<u.length;f++){const p=u[d],_=u[f];_.start<=p.start+p.count+1?p.count=Math.max(p.count,_.start+_.count-p.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,p=u.length;f<p;f++){const _=u[f];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(i.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Hm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vm=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Gm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$m=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Zm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Km=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Ym=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qm=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,eg=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,tg=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,ng=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,ig=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ag=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,og=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,lg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,cg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,hg=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,ug=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,dg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gg="gl_FragColor = linearToOutputTexel( gl_FragColor );",vg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_g=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Mg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,xg=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,yg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Sg=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,bg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Tg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Eg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,wg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ag=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Rg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Lg=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Pg=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Ig=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Dg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ng=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ug=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,zg=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kg=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Fg=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Og=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Bg=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Hg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vg=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Gg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$g=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Kg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Yg=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,e0=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,t0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,n0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,i0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,s0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,r0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,a0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,l0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,c0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,h0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,u0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,d0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,f0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,p0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,m0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,g0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,v0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,M0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,x0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,y0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,S0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,b0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,T0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,E0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,w0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,A0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,R0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,C0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,L0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,P0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,I0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,D0=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,N0=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,U0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,k0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,F0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,O0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const B0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,H0=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,V0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,G0=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,X0=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,q0=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Z0=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,K0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,j0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,J0=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Q0=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ev=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,tv=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,nv=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,iv=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sv=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,rv=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,av=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,ov=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,lv=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,cv=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hv=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,uv=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,dv=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,fv=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,pv=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,mv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,gv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,vv=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,_v=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Mv=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ze={alphahash_fragment:Hm,alphahash_pars_fragment:Vm,alphamap_fragment:Gm,alphamap_pars_fragment:Wm,alphatest_fragment:$m,alphatest_pars_fragment:Xm,aomap_fragment:qm,aomap_pars_fragment:Zm,batching_pars_vertex:Km,batching_vertex:Ym,begin_vertex:jm,beginnormal_vertex:Jm,bsdfs:Qm,iridescence_fragment:eg,bumpmap_pars_fragment:tg,clipping_planes_fragment:ng,clipping_planes_pars_fragment:ig,clipping_planes_pars_vertex:sg,clipping_planes_vertex:rg,color_fragment:ag,color_pars_fragment:og,color_pars_vertex:lg,color_vertex:cg,common:hg,defaultnormal_vertex:ug,displacementmap_pars_vertex:dg,displacementmap_vertex:fg,emissivemap_fragment:pg,emissivemap_pars_fragment:mg,colorspace_fragment:gg,colorspace_pars_fragment:vg,envmap_fragment:_g,envmap_common_pars_fragment:Mg,envmap_pars_fragment:xg,envmap_pars_vertex:yg,envmap_physical_pars_fragment:Ig,envmap_vertex:Sg,fog_vertex:bg,fog_pars_vertex:Tg,fog_fragment:Eg,fog_pars_fragment:wg,gradientmap_pars_fragment:Ag,lightmap_pars_fragment:Rg,lights_lambert_fragment:Cg,lights_lambert_pars_fragment:Lg,lights_pars_begin:Pg,lights_toon_fragment:Dg,lights_toon_pars_fragment:Ng,lights_phong_fragment:Ug,lights_phong_pars_fragment:zg,lights_physical_fragment:kg,lights_physical_pars_fragment:Fg,lights_fragment_begin:Og,lights_fragment_maps:Bg,lights_fragment_end:Hg,lightprobes_pars_fragment:Vg,logdepthbuf_fragment:Gg,logdepthbuf_pars_fragment:Wg,logdepthbuf_pars_vertex:$g,logdepthbuf_vertex:Xg,map_fragment:qg,map_pars_fragment:Zg,map_particle_fragment:Kg,map_particle_pars_fragment:Yg,metalnessmap_fragment:jg,metalnessmap_pars_fragment:Jg,morphinstance_vertex:Qg,morphcolor_vertex:e0,morphnormal_vertex:t0,morphtarget_pars_vertex:n0,morphtarget_vertex:i0,normal_fragment_begin:s0,normal_fragment_maps:r0,normal_pars_fragment:a0,normal_pars_vertex:o0,normal_vertex:l0,normalmap_pars_fragment:c0,clearcoat_normal_fragment_begin:h0,clearcoat_normal_fragment_maps:u0,clearcoat_pars_fragment:d0,iridescence_pars_fragment:f0,opaque_fragment:p0,packing:m0,premultiplied_alpha_fragment:g0,project_vertex:v0,dithering_fragment:_0,dithering_pars_fragment:M0,roughnessmap_fragment:x0,roughnessmap_pars_fragment:y0,shadowmap_pars_fragment:S0,shadowmap_pars_vertex:b0,shadowmap_vertex:T0,shadowmask_pars_fragment:E0,skinbase_vertex:w0,skinning_pars_vertex:A0,skinning_vertex:R0,skinnormal_vertex:C0,specularmap_fragment:L0,specularmap_pars_fragment:P0,tonemapping_fragment:I0,tonemapping_pars_fragment:D0,transmission_fragment:N0,transmission_pars_fragment:U0,uv_pars_fragment:z0,uv_pars_vertex:k0,uv_vertex:F0,worldpos_vertex:O0,background_vert:B0,background_frag:H0,backgroundCube_vert:V0,backgroundCube_frag:G0,cube_vert:W0,cube_frag:$0,depth_vert:X0,depth_frag:q0,distance_vert:Z0,distance_frag:K0,equirect_vert:Y0,equirect_frag:j0,linedashed_vert:J0,linedashed_frag:Q0,meshbasic_vert:ev,meshbasic_frag:tv,meshlambert_vert:nv,meshlambert_frag:iv,meshmatcap_vert:sv,meshmatcap_frag:rv,meshnormal_vert:av,meshnormal_frag:ov,meshphong_vert:lv,meshphong_frag:cv,meshphysical_vert:hv,meshphysical_frag:uv,meshtoon_vert:dv,meshtoon_frag:fv,points_vert:pv,points_frag:mv,shadow_vert:gv,shadow_frag:vv,sprite_vert:_v,sprite_frag:Mv},Me={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new Ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new Ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},Zn={basic:{uniforms:an([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:an([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Ie(0)},envMapIntensity:{value:1}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:an([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:an([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:an([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new Ie(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:an([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:an([Me.points,Me.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:an([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:an([Me.common,Me.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:an([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:an([Me.sprite,Me.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distance:{uniforms:an([Me.common,Me.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distance_vert,fragmentShader:Ze.distance_frag},shadow:{uniforms:an([Me.lights,Me.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};Zn.physical={uniforms:an([Zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new Ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Be},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new Ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new Ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};const ea={r:0,b:0,g:0},xv=new $e,id=new Be;id.set(-1,0,0,0,1,0,0,0,1);function yv(i,e,t,n,s,r){const a=new Ie(0);let o=s===!0?0:1,l,c,h=null,u=0,d=null;function f(M){let w=M.isScene===!0?M.background:null;if(w&&w.isTexture){const T=M.backgroundBlurriness>0;w=e.get(w,T)}return w}function p(M){let w=!1;const T=f(M);T===null?m(a,o):T&&T.isColor&&(m(T,1),w=!0);const R=i.xr.getEnvironmentBlendMode();R==="additive"?t.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(M,w){const T=f(w);T&&T.isCubeTexture?(c===void 0&&(c=new Ct(new An(1,1,1),new xi({name:"BackgroundCubeMaterial",uniforms:Ns(Zn.backgroundCube.uniforms),vertexShader:Zn.backgroundCube.vertexShader,fragmentShader:Zn.backgroundCube.fragmentShader,side:dn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,b,v){this.matrixWorld.copyPosition(v.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=T,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(xv.makeRotationFromEuler(w.backgroundRotation)).transpose(),T.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(id),c.material.toneMapped=je.getTransfer(T.colorSpace)!==lt,(h!==T||u!==T.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=T,u=T.version,d=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):T&&T.isTexture&&(l===void 0&&(l=new Ct(new Ds(2,2),new xi({name:"BackgroundMaterial",uniforms:Ns(Zn.background.uniforms),vertexShader:Zn.background.vertexShader,fragmentShader:Zn.background.fragmentShader,side:ki,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=T,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=je.getTransfer(T.colorSpace)!==lt,T.matrixAutoUpdate===!0&&T.updateMatrix(),l.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||u!==T.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=T,u=T.version,d=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function m(M,w){M.getRGB(ea,Ku(i)),t.buffers.color.setClear(ea.r,ea.g,ea.b,w,r)}function g(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,w=1){a.set(M),o=w,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,m(a,o)},render:p,addToRenderList:_,dispose:g}}function Sv(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null);let r=s,a=!1;function o(O,W,j,y,C){let z=!1;const k=u(O,y,j,W);r!==k&&(r=k,c(r.object)),z=f(O,y,j,C),z&&p(O,y,j,C),C!==null&&e.update(C,i.ELEMENT_ARRAY_BUFFER),(z||a)&&(a=!1,T(O,W,j,y),C!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(C).buffer))}function l(){return i.createVertexArray()}function c(O){return i.bindVertexArray(O)}function h(O){return i.deleteVertexArray(O)}function u(O,W,j,y){const C=y.wireframe===!0;let z=n[W.id];z===void 0&&(z={},n[W.id]=z);const k=O.isInstancedMesh===!0?O.id:0;let V=z[k];V===void 0&&(V={},z[k]=V);let P=V[j.id];P===void 0&&(P={},V[j.id]=P);let N=P[C];return N===void 0&&(N=d(l()),P[C]=N),N}function d(O){const W=[],j=[],y=[];for(let C=0;C<t;C++)W[C]=0,j[C]=0,y[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:j,attributeDivisors:y,object:O,attributes:{},index:null}}function f(O,W,j,y){const C=r.attributes,z=W.attributes;let k=0;const V=j.getAttributes();for(const P in V)if(V[P].location>=0){const H=C[P];let se=z[P];if(se===void 0&&(P==="instanceMatrix"&&O.instanceMatrix&&(se=O.instanceMatrix),P==="instanceColor"&&O.instanceColor&&(se=O.instanceColor)),H===void 0||H.attribute!==se||se&&H.data!==se.data)return!0;k++}return r.attributesNum!==k||r.index!==y}function p(O,W,j,y){const C={},z=W.attributes;let k=0;const V=j.getAttributes();for(const P in V)if(V[P].location>=0){let H=z[P];H===void 0&&(P==="instanceMatrix"&&O.instanceMatrix&&(H=O.instanceMatrix),P==="instanceColor"&&O.instanceColor&&(H=O.instanceColor));const se={};se.attribute=H,H&&H.data&&(se.data=H.data),C[P]=se,k++}r.attributes=C,r.attributesNum=k,r.index=y}function _(){const O=r.newAttributes;for(let W=0,j=O.length;W<j;W++)O[W]=0}function m(O){g(O,0)}function g(O,W){const j=r.newAttributes,y=r.enabledAttributes,C=r.attributeDivisors;j[O]=1,y[O]===0&&(i.enableVertexAttribArray(O),y[O]=1),C[O]!==W&&(i.vertexAttribDivisor(O,W),C[O]=W)}function M(){const O=r.newAttributes,W=r.enabledAttributes;for(let j=0,y=W.length;j<y;j++)W[j]!==O[j]&&(i.disableVertexAttribArray(j),W[j]=0)}function w(O,W,j,y,C,z,k){k===!0?i.vertexAttribIPointer(O,W,j,C,z):i.vertexAttribPointer(O,W,j,y,C,z)}function T(O,W,j,y){_();const C=y.attributes,z=j.getAttributes(),k=W.defaultAttributeValues;for(const V in z){const P=z[V];if(P.location>=0){let N=C[V];if(N===void 0&&(V==="instanceMatrix"&&O.instanceMatrix&&(N=O.instanceMatrix),V==="instanceColor"&&O.instanceColor&&(N=O.instanceColor)),N!==void 0){const H=N.normalized,se=N.itemSize,Z=e.get(N);if(Z===void 0)continue;const D=Z.buffer,K=Z.type,re=Z.bytesPerElement,oe=K===i.INT||K===i.UNSIGNED_INT||N.gpuType===Nl;if(N.isInterleavedBufferAttribute){const ie=N.data,be=ie.isInterleavedBuffer===!0?ie.stride:ie.itemSize,Ae=N.offset;if(ie.isInstancedInterleavedBuffer||ie.isInstancedBufferAttribute){for(let xe=0;xe<P.locationSize;xe++)g(P.location+xe,ie.meshPerAttribute);O.isInstancedMesh!==!0&&y._maxInstanceCount===void 0&&(y._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let xe=0;xe<P.locationSize;xe++)m(P.location+xe);i.bindBuffer(i.ARRAY_BUFFER,D);for(let xe=0;xe<P.locationSize;xe++)w(P.location+xe,se/P.locationSize,K,H,be*re,(Ae+se/P.locationSize*xe)*re,oe)}else{if(N.isInstancedBufferAttribute){for(let ie=0;ie<P.locationSize;ie++)g(P.location+ie,N.meshPerAttribute);O.isInstancedMesh!==!0&&y._maxInstanceCount===void 0&&(y._maxInstanceCount=N.meshPerAttribute*N.count)}else for(let ie=0;ie<P.locationSize;ie++)m(P.location+ie);i.bindBuffer(i.ARRAY_BUFFER,D);for(let ie=0;ie<P.locationSize;ie++)w(P.location+ie,se/P.locationSize,K,H,se*re,se/P.locationSize*ie*re,oe)}}else if(k!==void 0){const H=k[V];if(H!==void 0)switch(H.length){case 2:i.vertexAttrib2fv(P.location,H);break;case 3:i.vertexAttrib3fv(P.location,H);break;case 4:i.vertexAttrib4fv(P.location,H);break;default:i.vertexAttrib1fv(P.location,H)}}}}M()}function R(){F();for(const O in n){const W=n[O];for(const j in W){const y=W[j];for(const C in y){const z=y[C];for(const k in z)h(z[k].object),delete z[k];delete y[C]}}delete n[O]}}function b(O){if(n[O.id]===void 0)return;const W=n[O.id];for(const j in W){const y=W[j];for(const C in y){const z=y[C];for(const k in z)h(z[k].object),delete z[k];delete y[C]}}delete n[O.id]}function v(O){for(const W in n){const j=n[W];for(const y in j){const C=j[y];if(C[O.id]===void 0)continue;const z=C[O.id];for(const k in z)h(z[k].object),delete z[k];delete C[O.id]}}}function E(O){for(const W in n){const j=n[W],y=O.isInstancedMesh===!0?O.id:0,C=j[y];if(C!==void 0){for(const z in C){const k=C[z];for(const V in k)h(k[V].object),delete k[V];delete C[z]}delete j[y],Object.keys(j).length===0&&delete n[W]}}}function F(){I(),a=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:F,resetDefaultState:I,dispose:R,releaseStatesOfGeometry:b,releaseStatesOfObject:E,releaseStatesOfProgram:v,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function bv(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];t.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Tv(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const v=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==wn&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){const E=v===ti&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(v!==gn&&v!==vn&&!E&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const h=l(c);h!==c&&(Le("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=t.logarithmicDepthBuffer===!0&&u===!1;t.reversedDepthBuffer===!0&&u===!1&&Le("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&u===!0&&Le("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),R=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:_,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:M,maxVaryings:w,maxFragmentUniforms:T,maxSamples:R,samples:b}}function Ev(i){const e=this;let t=null,n=0,s=!1,r=!1;const a=new Pi,o=new Be,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){t=h(u,d,0)},this.setState=function(u,d,f){const p=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{const M=r?0:n,w=M*4;let T=g.clippingState||null;l.value=T,T=h(p,d,w,f);for(let R=0;R!==w;++R)T[R]=t[R];g.clippingState=T,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,d,f,p){const _=u!==null?u.length:0;let m=null;if(_!==0){if(m=l.value,p!==!0||m===null){const g=f+_*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<g)&&(m=new Float32Array(g));for(let w=0,T=f;w!==_;++w,T+=4)a.copy(u[w]).applyMatrix4(M,o),a.normal.toArray(m,T),m[T+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}class Ql extends Jn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Xu(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new An(5,5,5),r=new xi({name:"CubemapFromEquirect",uniforms:Ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:dn,blending:ys});r.uniforms.tEquirect.value=t;const a=new Ct(s,r),o=t.minFilter;return t.minFilter===jn&&(t.minFilter=Wt),new _l(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}}const xh=256,wv=3,Av=20,sd=256,rd=16,Rv=3,Cv=new G,Lv=new Ie;class Ea{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new _l(1,10,null),this._boxMesh=new Ct(new An(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){const{size:a=256,position:o=Cv}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);const u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(Lv));const m=new _l(n,s,h);return m.position.copy(o),m.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=_,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(xh,ku(e))}_fromTexture(e,t){e.mapping===Rs||e.mapping===mr?this._setSize(e.image.length===0?xh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){const e=this._cubeSize,t=yh(e,!1,!1),n=Math.log2(e)-wv;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=yh(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){const s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Rs||e.mapping===mr?(this._cubemapMaterial===null&&(this._cubemapMaterial=bh()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sh()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Pv(),this._integrationMaterial=Iv());const t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/rd);for(let a=0;a<=n;a++){const o=Ea.lodToRoughness(a,n);if(a>n-Rv)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(t)+.5*Math.log2(6/(sd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Dv());const n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}}function yh(i,e,t){return new Ql(i,{minFilter:jn,generateMipmaps:e,type:ti,colorSpace:_n,depthBuffer:t})}function Er(i,e,t){return new xi({name:i,uniforms:e,vertexShader:Ze.cube_vert,fragmentShader:t,side:dn,blending:ys,depthTest:!1,depthWrite:!1})}function Pv(){return Er("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${sd}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Iv(){return Er("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:rd}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Dv(){return Er("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Av}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Sh(){return Er("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function bh(){return Er("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Nv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){const f=d.mapping;if(f===Ka||f===Ya)if(e.has(d)){const p=e.get(d).texture;return o(p,d.mapping)}else{const p=d.image;if(p&&p.height>0){const _=new Ql(p.height);return _.fromEquirectangularTexture(i,d),e.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){const f=d.mapping,p=f===Ka||f===Ya,_=f===Rs||f===mr;if(p||_){let m=t.get(d);const g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return n===null&&(n=new Ea(i)),m=p?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{const M=d.image;return p&&M&&M.height>0||_&&M&&l(M)?(n===null&&(n=new Ea(i)),m=p?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===Ka?d.mapping=Rs:f===Ya&&(d.mapping=mr),d}function l(d){let f=0;const p=6;for(let _=0;_<p;_++)d[_]!==void 0&&f++;return f===p}function c(d){const f=d.target;f.removeEventListener("dispose",c);const p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(d){const f=d.target;f.removeEventListener("dispose",h);const p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function u(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function Uv(i){const e={};function t(n){if(e[n]!==void 0)return e[n];const s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Ss("WebGLRenderer: "+n+" extension not supported."),s}}}function zv(i,e,t,n){const s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&e.remove(p.index);for(const m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);const _=r.get(p);_&&(e.remove(_),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function c(p,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function h(p){const _=p.attributes;for(const m in _)e.update(_[m],i.ARRAY_BUFFER)}function u(p){const _=p.index,m=p.attributes.position;let g=0;if(m===void 0)return;const M=_!==null?_.array.length:m.array.length/3-1,w=m.count>=65535?Vu:Hu,T=new w(Math.ceil(M/3)*6,1),R=T.array;if(_!==null){const v=_.array;g=_.version;for(let E=0,F=0;E<M;E+=3){const I=v[E+0],O=v[E+1],W=v[E+2];R[F++]=I,R[F++]=O,R[F++]=O,R[F++]=W,R[F++]=W,R[F++]=I}}else{g=m.version;for(let v=0,E=0;v<M;v+=3){const F=v+0,I=v+1,O=v+2;R[E++]=F,R[E++]=I,R[E++]=I,R[E++]=O,R[E++]=O,R[E++]=F}}T.version=g;const b=r.get(p);b&&e.remove(b),r.set(p,T)}function d(p){const _=r.get(p);if(_){const m=p.index;m!==null&&_.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(const p in s){const _=s[p].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function kv(i,e,t){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),t.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),t.update(d,n,f))}function h(u,d,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let _=0;for(let m=0;m<f;m++)_+=d[m];t.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Fv(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:ze("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Ov(i,e,t){const n=new WeakMap,s=new pt;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=n.get(o);if(d===void 0||d.count!==u){let F=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",F)};d!==void 0&&d.texture.dispose();const f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let w=0;f===!0&&(w=1),p===!0&&(w=2),_===!0&&(w=3);let T=o.attributes.position.count*w,R=1;T>e.maxTextureSize&&(R=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);const b=new Float32Array(T*R*4*u),v=new Fu(b,T,R,u);v.type=vn,v.needsUpdate=!0;const E=w*4;for(let I=0;I<u;I++){const O=m[I],W=g[I],j=M[I],y=T*R*4*I;for(let C=0;C<O.count;C++){const z=C*E;f===!0&&(s.fromBufferAttribute(O,C),b[y+z+0]=s.x,b[y+z+1]=s.y,b[y+z+2]=s.z,b[y+z+3]=0),p===!0&&(s.fromBufferAttribute(W,C),b[y+z+4]=s.x,b[y+z+5]=s.y,b[y+z+6]=s.z,b[y+z+7]=0),_===!0&&(s.fromBufferAttribute(j,C),b[y+z+8]=s.x,b[y+z+9]=s.y,b[y+z+10]=s.z,b[y+z+11]=j.itemSize===4?s.w:1)}}d={count:u,texture:v,size:new Ye(T,R)},n.set(o,d),o.addEventListener("dispose",F)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];const p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function Bv(i,e,t,n,s){let r=new WeakMap;function a(c){const h=s.render.frame,u=c.geometry,d=e.get(c,u);if(r.get(d)!==h&&(e.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}const Hv={[gu]:"LINEAR_TONE_MAPPING",[vu]:"REINHARD_TONE_MAPPING",[_u]:"CINEON_TONE_MAPPING",[Mu]:"ACES_FILMIC_TONE_MAPPING",[yu]:"AGX_TONE_MAPPING",[Su]:"NEUTRAL_TONE_MAPPING",[xu]:"CUSTOM_TONE_MAPPING"};function Vv(i,e,t,n,s,r){const a=new Jn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new nn;h.setAttribute("position",new cn([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new cn([0,2,0,0,2,0],2));const u=new tm({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new Ct(h,u),f=new Ba(-1,1,1,-1,0,1);let p=null,_=null,m=!1,g,M=null,w=[],T=!1;this.setSize=function(R,b){a.setSize(R,b),o!==null&&o.setSize(R,b),l!==null&&l.setSize(R,b);for(let v=0;v<w.length;v++){const E=w[v];E.setSize&&E.setSize(R,b)}},this.setEffects=function(R){w=R,T=w.length>0&&w[0].isRenderPass===!0;const b=a.width,v=a.height;w.length>0&&o===null&&(o=new Jn(b,v,{type:ti,depthBuffer:!1,stencilBuffer:!1}),l=new Jn(b,v,{type:ti,depthBuffer:!1,stencilBuffer:!1}));const E=s===!0&&w.some(F=>F.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&c===null&&(c=new Is(b,v),r===!0&&(c.format=Ui,c.type=Ls)),a.dispose(),a.depthTexture=E?c:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let F=0;F<w.length;F++){const I=w[F];I.setSize&&I.setSize(b,v),E&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(R,b){if(m||R.toneMapping===vi&&w.length===0)return!1;if(M=b,b!==null){const v=b.width,E=b.height;(a.width!==v||a.height!==E)&&this.setSize(v,E)}return T===!1&&R.setRenderTarget(a),g=R.toneMapping,R.toneMapping=vi,!0},this.hasRenderPass=function(){return T},this.end=function(R,b){R.toneMapping=g,m=!0;let v=a,E=o;for(let F=0;F<w.length;F++){const I=w[F];I.enabled!==!1&&(I.render(R,E,v,b),I.needsSwap!==!1&&(v=E,E=E===o?l:o))}if(p!==R.outputColorSpace||_!==R.toneMapping){p=R.outputColorSpace,_=R.toneMapping,u.defines={},je.getTransfer(p)===lt&&(u.defines.SRGB_TRANSFER="");const F=Hv[_];F&&(u.defines[F]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=v.texture,R.setRenderTarget(M),R.render(d,f),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}const ad=new $t,od=new Is(1,1),ld=new qu(1),cd=new Fu,hd=new Ap,ud=new Xu,Th=[],Eh=[],wh=new Float32Array(16),Ah=new Float32Array(9),Rh=new Float32Array(4);function Hs(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=Th[s];if(r===void 0&&(r=new Float32Array(s),Th[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Ft(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ot(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ha(i,e){let t=Eh[e];t===void 0&&(t=new Int32Array(e),Eh[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Gv(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Wv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2fv(this.addr,e),Ot(t,e)}}function $v(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ft(t,e))return;i.uniform3fv(this.addr,e),Ot(t,e)}}function Xv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4fv(this.addr,e),Ot(t,e)}}function qv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ot(t,e)}else{if(Ft(t,n))return;Rh.set(n),i.uniformMatrix2fv(this.addr,!1,Rh),Ot(t,n)}}function Zv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ot(t,e)}else{if(Ft(t,n))return;Ah.set(n),i.uniformMatrix3fv(this.addr,!1,Ah),Ot(t,n)}}function Kv(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(Ft(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ot(t,e)}else{if(Ft(t,n))return;wh.set(n),i.uniformMatrix4fv(this.addr,!1,wh),Ot(t,n)}}function Yv(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function jv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2iv(this.addr,e),Ot(t,e)}}function Jv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;i.uniform3iv(this.addr,e),Ot(t,e)}}function Qv(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4iv(this.addr,e),Ot(t,e)}}function e_(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function t_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;i.uniform2uiv(this.addr,e),Ot(t,e)}}function n_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;i.uniform3uiv(this.addr,e),Ot(t,e)}}function i_(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;i.uniform4uiv(this.addr,e),Ot(t,e)}}function Va(i){return i.version===0&&(i.compareFunction=Nu,i.needsUpdate=!0),i}function s_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Va(od):r=ad,t.setTexture2D(e||r,s)}function r_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||hd,s)}function a_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Va(ld):r=ud,t.setTextureCube(e||r,s)}function o_(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||cd,s)}function l_(i){switch(i){case 5126:return Gv;case 35664:return Wv;case 35665:return $v;case 35666:return Xv;case 35674:return qv;case 35675:return Zv;case 35676:return Kv;case 5124:case 35670:return Yv;case 35667:case 35671:return jv;case 35668:case 35672:return Jv;case 35669:case 35673:return Qv;case 5125:return e_;case 36294:return t_;case 36295:return n_;case 36296:return i_;case 35678:case 36198:case 36298:case 36306:case 35682:return s_;case 35679:case 36299:case 36307:return r_;case 35680:case 36300:case 36308:case 36293:return a_;case 36289:case 36303:case 36311:case 36292:return o_}}function c_(i,e){i.uniform1fv(this.addr,e)}function h_(i,e){const t=Hs(e,this.size,2);i.uniform2fv(this.addr,t)}function u_(i,e){const t=Hs(e,this.size,3);i.uniform3fv(this.addr,t)}function d_(i,e){const t=Hs(e,this.size,4);i.uniform4fv(this.addr,t)}function f_(i,e){const t=Hs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function p_(i,e){const t=Hs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function m_(i,e){const t=Hs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function g_(i,e){i.uniform1iv(this.addr,e)}function v_(i,e){i.uniform2iv(this.addr,e)}function __(i,e){i.uniform3iv(this.addr,e)}function M_(i,e){i.uniform4iv(this.addr,e)}function x_(i,e){i.uniform1uiv(this.addr,e)}function y_(i,e){i.uniform2uiv(this.addr,e)}function S_(i,e){i.uniform3uiv(this.addr,e)}function b_(i,e){i.uniform4uiv(this.addr,e)}function T_(i,e,t){const n=this.cache,s=e.length,r=Ha(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Ot(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Va(od):a=ad;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function E_(i,e,t){const n=this.cache,s=e.length,r=Ha(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Ot(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||hd,r[a])}function w_(i,e,t){const n=this.cache,s=e.length,r=Ha(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Ot(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Va(ld):a=ud;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function A_(i,e,t){const n=this.cache,s=e.length,r=Ha(t,s);Ft(n,r)||(i.uniform1iv(this.addr,r),Ot(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||cd,r[a])}function R_(i){switch(i){case 5126:return c_;case 35664:return h_;case 35665:return u_;case 35666:return d_;case 35674:return f_;case 35675:return p_;case 35676:return m_;case 5124:case 35670:return g_;case 35667:case 35671:return v_;case 35668:case 35672:return __;case 35669:case 35673:return M_;case 5125:return x_;case 36294:return y_;case 36295:return S_;case 36296:return b_;case 35678:case 36198:case 36298:case 36306:case 35682:return T_;case 35679:case 36299:case 36307:return E_;case 35680:case 36300:case 36308:case 36293:return w_;case 36289:case 36303:case 36311:case 36292:return A_}}class C_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=l_(t.type)}}class L_{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=R_(t.type)}}class P_{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],n)}}}const Eo=/(\w+)(\])?(\[|\.)?/g;function Ch(i,e){i.seq.push(e),i.map[e.id]=e}function I_(i,e,t){const n=i.name,s=n.length;for(Eo.lastIndex=0;;){const r=Eo.exec(n),a=Eo.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ch(t,c===void 0?new C_(o,i,e):new L_(o,i,e));break}else{let u=t.map[o];u===void 0&&(u=new P_(o),Ch(t,u)),t=u}}}class da{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);I_(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&n.push(a)}return n}}function Lh(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const D_=37297;let N_=0;function U_(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}const Ph=new Be;function z_(i){je._getMatrix(Ph,je.workingColorSpace,i);const e=`mat3( ${Ph.elements.map(t=>t.toFixed(4))} )`;switch(je.getTransfer(i)){case Ma:return[e,"LinearTransferOETF"];case lt:return[e,"sRGBTransferOETF"];default:return Le("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ih(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+U_(i.getShaderSource(e),o)}else return r}function k_(i,e){const t=z_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const F_={[gu]:"Linear",[vu]:"Reinhard",[_u]:"Cineon",[Mu]:"ACESFilmic",[yu]:"AgX",[Su]:"Neutral",[xu]:"Custom"};function O_(i,e){const t=F_[e];return t===void 0?(Le("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ta=new G;function B_(){je.getLuminanceCoefficients(ta);const i=ta.x.toFixed(4),e=ta.y.toFixed(4),t=ta.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function H_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(rr).join(`
`)}function V_(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function G_(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),a=r.name;let o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function rr(i){return i!==""}function Dh(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Nh(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const W_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ml(i){return i.replace(W_,$_)}function $_(i,e){const t=Ze[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ml(t)}const X_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uh(i){return i.replace(X_,q_)}function q_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function zh(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const Z_={[lr]:"SHADOWMAP_TYPE_PCF",[tr]:"SHADOWMAP_TYPE_VSM"};function K_(i){return Z_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Y_={[mr]:"ENVMAP_MODE_REFRACTION"};function j_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Y_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const J_={[Dl]:"ENVMAP_BLENDING_MULTIPLY",[Vf]:"ENVMAP_BLENDING_MIX",[Gf]:"ENVMAP_BLENDING_ADD"};function Q_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":J_[i.combine]||"ENVMAP_BLENDING_NONE"}function eM(i,e,t,n){const s=i.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=K_(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=j_(t),u=Q_(t),d=H_(t),f=V_(r),p=s.createProgram();let _,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(rr).join(`
`),_.length>0&&(_+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(rr).join(`
`),m.length>0&&(m+=`
`)):(_=[zh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(rr).join(`
`),m=[zh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==vi?"#define TONE_MAPPING":"",t.toneMapping!==vi?Ze.tonemapping_pars_fragment:"",t.toneMapping!==vi?O_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,k_("linearToOutputTexel",t.outputColorSpace),B_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(rr).join(`
`)),a=Ml(a),a=Dh(a,t),a=Nh(a,t),o=Ml(o),o=Dh(o,t),o=Nh(o,t),a=Uh(a),o=Uh(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,m=["#define varying in",t.glslVersion===Ic?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ic?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const M=g+_+a,w=g+m+o,T=Lh(s,s.VERTEX_SHADER,M),R=Lh(s,s.FRAGMENT_SHADER,w);s.attachShader(p,T),s.attachShader(p,R),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function b(I){if(i.debug.checkShaderErrors){const O=s.getProgramInfoLog(p)||"",W=s.getShaderInfoLog(T)||"",j=s.getShaderInfoLog(R)||"",y=O.trim(),C=W.trim(),z=j.trim();let k=!0,V=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(k=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,T,R);else{const P=Ih(s,T,"vertex"),N=Ih(s,R,"fragment");ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+y+`
`+P+`
`+N)}else y!==""?Le("WebGLProgram: Program Info Log:",y):(C===""||z==="")&&(V=!1);V&&(I.diagnostics={runnable:k,programLog:y,vertexShader:{log:C,prefix:_},fragmentShader:{log:z,prefix:m}})}s.deleteShader(T),s.deleteShader(R),v=new da(s,p),E=G_(s,p)}let v;this.getUniforms=function(){return v===void 0&&b(this),v};let E;this.getAttributes=function(){return E===void 0&&b(this),E};let F=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(p,D_)),F},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=N_++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=T,this.fragmentShader=R,this}let tM=0;class nM{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new iM(e),t.set(e,n)),n}}class iM{constructor(e){this.id=tM++,this.code=e,this.usedTimes=0}}function sM(i){return i===es||i===ga||i===va}function rM(i,e,t,n,s,r){const a=new Ou,o=new nM,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,E,F,I,O,W){const j=I.fog,y=O.geometry,C=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?I.environment:null,z=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,k=e.get(v.envMap||C,z),V=d[v.type];let P=n.precision;v.precision!==null&&(P=n.getMaxPrecision(v.precision),P!==v.precision&&Le("WebGLProgram.getParameters:",v.precision,"not supported, using",P,"instead."));const N=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,H=N!==void 0?N.length:0;let se=0;y.morphAttributes.position!==void 0&&(se=1),y.morphAttributes.normal!==void 0&&(se=2),y.morphAttributes.color!==void 0&&(se=3);let Z,D,K,re;if(V){const _e=Zn[V];Z=_e.vertexShader,D=_e.fragmentShader}else{Z=v.vertexShader,D=v.fragmentShader;const _e=o.getVertexShaderStage(v),ot=o.getFragmentShaderStage(v);o.update(v,_e,ot),K=_e.id,re=ot.id}const oe=i.getRenderTarget(),ie=i.state.buffers.depth.getReversed(),be=O.isInstancedMesh===!0,Ae=O.isBatchedMesh===!0,xe=!!v.map,ke=!!v.matcap,Xe=!!k,Pe=Xe&&k.isPMREMTexture===!0,Ve=!!v.aoMap,tt=!!v.lightMap,ht=!!v.bumpMap&&v.wireframe===!1,it=!!v.normalMap,Yt=!!v.displacementMap,St=!!v.emissiveMap,Bt=!!v.metalnessMap,Lt=!!v.roughnessMap,At=v.anisotropy>0,B=v.clearcoat>0,jt=v.diffuseRoughness>0,ut=v.dispersion>0,mt=v.retroreflectivity>0,ve=v.iridescence>0,Ut=v.sheen>0,Ue=v.transmission>0,Fe=At&&!!v.anisotropyMap,A=B&&!!v.clearcoatMap,x=B&&!!v.clearcoatNormalMap,X=B&&!!v.clearcoatRoughnessMap,ae=jt&&!!v.diffuseRoughnessMap,ne=ve&&!!v.iridescenceMap,he=ve&&!!v.iridescenceThicknessMap,me=Ut&&!!v.sheenColorMap,Q=Ut&&!!v.sheenRoughnessMap,ee=!!v.specularMap,de=!!v.specularColorMap,L=!!v.specularIntensityMap,te=Ue&&!!v.transmissionMap,J=Ue&&!!v.thicknessMap,fe=!!v.gradientMap,ce=!!v.alphaMap,ue=v.alphaTest>0,Ce=!!v.alphaHash,qe=!!v.extensions;let le=vi;v.toneMapped&&(oe===null||oe.isXRRenderTarget===!0)&&(le=i.toneMapping);const De=Pe?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,Ge={shaderID:V,shaderType:v.type,shaderName:v.name,vertexShader:Z,fragmentShader:D,defines:v.defines,customVertexShaderID:K,customFragmentShaderID:re,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:P,batching:Ae,batchingColor:Ae&&O._colorsTexture!==null,instancing:be,instancingColor:be&&O.instanceColor!==null,instancingMorph:be&&O.morphTexture!==null,outputColorSpace:oe===null?i.outputColorSpace:oe.isXRRenderTarget===!0?oe.texture.colorSpace:je.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:xe,matcap:ke,envMap:Xe,envMapMode:Xe&&k.mapping,envMapPMREM:Pe,envMapMaxLod:Pe?De.length-1:null,envMapSize:Pe?De[0].width:null,aoMap:Ve,lightMap:tt,bumpMap:ht,normalMap:it,displacementMap:Yt,emissiveMap:St,normalMapObjectSpace:it&&v.normalMapType===Zf,normalMapTangentSpace:it&&v.normalMapType===_a,packedNormalMap:it&&v.normalMapType===_a&&sM(v.normalMap.format),metalnessMap:Bt,roughnessMap:Lt,anisotropy:At,anisotropyMap:Fe,clearcoat:B,clearcoatMap:A,clearcoatNormalMap:x,clearcoatRoughnessMap:X,diffuseRoughness:jt,diffuseRoughnessMap:ae,dispersion:ut,retroreflection:mt,iridescence:ve,iridescenceMap:ne,iridescenceThicknessMap:he,sheen:Ut,sheenColorMap:me,sheenRoughnessMap:Q,specularMap:ee,specularColorMap:de,specularIntensityMap:L,transmission:Ue,transmissionMap:te,thicknessMap:J,gradientMap:fe,opaque:v.transparent===!1&&v.blending===cr&&v.alphaToCoverage===!1,alphaMap:ce,alphaTest:ue,alphaHash:Ce,combine:v.combine,mapUv:xe&&f(v.map.channel),aoMapUv:Ve&&f(v.aoMap.channel),lightMapUv:tt&&f(v.lightMap.channel),bumpMapUv:ht&&f(v.bumpMap.channel),normalMapUv:it&&f(v.normalMap.channel),displacementMapUv:Yt&&f(v.displacementMap.channel),emissiveMapUv:St&&f(v.emissiveMap.channel),metalnessMapUv:Bt&&f(v.metalnessMap.channel),roughnessMapUv:Lt&&f(v.roughnessMap.channel),anisotropyMapUv:Fe&&f(v.anisotropyMap.channel),clearcoatMapUv:A&&f(v.clearcoatMap.channel),clearcoatNormalMapUv:x&&f(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&f(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ae&&f(v.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&f(v.iridescenceMap.channel),iridescenceThicknessMapUv:he&&f(v.iridescenceThicknessMap.channel),sheenColorMapUv:me&&f(v.sheenColorMap.channel),sheenRoughnessMapUv:Q&&f(v.sheenRoughnessMap.channel),specularMapUv:ee&&f(v.specularMap.channel),specularColorMapUv:de&&f(v.specularColorMap.channel),specularIntensityMapUv:L&&f(v.specularIntensityMap.channel),transmissionMapUv:te&&f(v.transmissionMap.channel),thicknessMapUv:J&&f(v.thicknessMap.channel),alphaMapUv:ce&&f(v.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(it||At),vertexNormals:!!y.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!y.attributes.uv&&(xe||ce),fog:!!j,useFog:v.fog===!0,fogExp2:!!j&&j.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||y.attributes.normal===void 0&&it===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ie,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:y.attributes.position!==void 0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:H,morphTextureStride:se,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:W.filter(_e=>_e.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:le,decodeVideoTexture:xe&&v.map.isVideoTexture===!0&&je.getTransfer(v.map.colorSpace)===lt,decodeVideoTextureEmissive:St&&v.emissiveMap.isVideoTexture===!0&&je.getTransfer(v.emissiveMap.colorSpace)===lt,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Nn,flipSided:v.side===dn,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:qe&&v.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qe&&v.extensions.multiDraw===!0||Ae)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ge.vertexUv1s=l.has(1),Ge.vertexUv2s=l.has(2),Ge.vertexUv3s=l.has(3),l.clear(),Ge}function _(v){const E=[];if(v.shaderID?E.push(v.shaderID):(E.push(v.customVertexShaderID),E.push(v.customFragmentShaderID)),v.defines!==void 0)for(const F in v.defines)E.push(F),E.push(v.defines[F]);return v.isRawShaderMaterial===!1&&(m(E,v),g(E,v),E.push(i.outputColorSpace)),E.push(v.customProgramCacheKey),E.join()}function m(v,E){v.push(E.precision),v.push(E.outputColorSpace),v.push(E.envMapMode),v.push(E.envMapPMREM),v.push(E.envMapMaxLod),v.push(E.envMapSize),v.push(E.mapUv),v.push(E.alphaMapUv),v.push(E.lightMapUv),v.push(E.aoMapUv),v.push(E.bumpMapUv),v.push(E.normalMapUv),v.push(E.displacementMapUv),v.push(E.emissiveMapUv),v.push(E.metalnessMapUv),v.push(E.roughnessMapUv),v.push(E.anisotropyMapUv),v.push(E.clearcoatMapUv),v.push(E.clearcoatNormalMapUv),v.push(E.clearcoatRoughnessMapUv),v.push(E.diffuseRoughnessMapUv),v.push(E.iridescenceMapUv),v.push(E.iridescenceThicknessMapUv),v.push(E.sheenColorMapUv),v.push(E.sheenRoughnessMapUv),v.push(E.specularMapUv),v.push(E.specularColorMapUv),v.push(E.specularIntensityMapUv),v.push(E.transmissionMapUv),v.push(E.thicknessMapUv),v.push(E.combine),v.push(E.fogExp2),v.push(E.sizeAttenuation),v.push(E.morphTargetsCount),v.push(E.numSunLights),v.push(E.numDirLights),v.push(E.numPointLights),v.push(E.numSpotLights),v.push(E.numSpotLightMaps),v.push(E.numHemiLights),v.push(E.numRectAreaLights),v.push(E.numSunLightShadows),v.push(E.numDirLightShadows),v.push(E.numPointLightShadows),v.push(E.numSpotLightShadows),v.push(E.numSpotLightShadowsWithMaps),v.push(E.numLightProbes),v.push(E.numLightProbeGrids),v.push(E.shadowMapType),v.push(E.toneMapping),v.push(E.numClippingPlanes),v.push(E.numClipIntersection),v.push(E.depthPacking)}function g(v,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function M(v){const E=d[v.type];let F;if(E){const I=Zn[E];F=Jp.clone(I.uniforms)}else F=v.uniforms;return F}function w(v,E){let F=h.get(E);return F!==void 0?++F.usedTimes:(F=new eM(i,E,v,s),c.push(F),h.set(E,F)),F}function T(v){if(--v.usedTimes===0){const E=c.indexOf(v);c[E]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function R(v){o.remove(v)}function b(){o.dispose()}return{getParameters:p,getProgramCacheKey:_,getUniforms:M,acquireProgram:w,releaseProgram:T,releaseShaderCache:R,programs:c,dispose:b}}function aM(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function oM(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function kh(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Fh(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,_,m,g){let M=i[e];return M===void 0?(M={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:m,group:g},i[e]=M):(M.id=d.id,M.object=d,M.geometry=f,M.material=p,M.materialVariant=a(d),M.groupOrder=_,M.renderOrder=d.renderOrder,M.z=m,M.group=g),e++,M}function l(d,f,p,_,m,g,M){M.reversedDepth===!0&&(m=-m);const w=o(d,f,p,_,m,g);p.transmission>0?n.push(w):p.transparent===!0?s.push(w):t.push(w)}function c(d,f,p,_,m,g){const M=o(d,f,p,_,m,g);p.transmission>0?n.unshift(M):p.transparent===!0?s.unshift(M):t.unshift(M)}function h(d,f){t.length>1&&t.sort(d||oM),n.length>1&&n.sort(f||kh),s.length>1&&s.sort(f||kh)}function u(){for(let d=e,f=i.length;d<f;d++){const p=i[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function lM(){let i=new WeakMap;function e(n,s){const r=i.get(n);let a;return r===void 0?(a=new Fh,i.set(n,[a])):s>=r.length?(a=new Fh,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function cM(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new G,color:new Ie};break;case"SpotLight":t={position:new G,direction:new G,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new G,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":t={direction:new G,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":t={color:new Ie,position:new G,halfWidth:new G,halfHeight:new G};break}return i[e.id]=t,t}}}function hM(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let uM=0;function dM(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function fM(i){const e=new cM,t=hM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new G);const s=new G,r=new $e,a=new $e;function o(c){let h=0,u=0,d=0;for(let W=0;W<9;W++)n.probe[W].set(0,0,0);let f=0,p=0,_=0,m=0,g=0,M=0,w=0,T=0,R=0,b=0,v=0,E=0,F=0,I=0;c.sort(dM);for(let W=0,j=c.length;W<j;W++){const y=c[W],C=y.color,z=y.intensity,k=y.distance;let V=null;if(y.shadow&&y.shadow.map&&(y.shadow.map.texture.format===es?V=y.shadow.map.texture:V=y.shadow.map.depthTexture||y.shadow.map.texture),y.isAmbientLight)h+=C.r*z,u+=C.g*z,d+=C.b*z;else if(y.isLightProbe){for(let P=0;P<9;P++)n.probe[P].addScaledVector(y.sh.coefficients[P],z);I++}else if(y.isSunLight){const P=e.get(y);if(P.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){const N=y.shadow,H=t.get(y);H.shadowIntensity=N.intensity,H.shadowBias=N.bias,H.shadowNormalBias=N.normalBias,H.shadowRadius=N.radius,H.shadowMapSize.copy(N.mapSize).multiply(N.getFrameExtents()),n.sunShadow[p]=H,n.sunShadowMap[p]=V;const se=N.getViewportCount();for(let Z=0;Z<se;Z++)n.sunShadowMatrix[_+Z]=N.getMatrix(Z),n.sunShadowCascade[_+Z]=N._cascadeData[Z];_+=se,p++}n.sun[f]=P,f++}else if(y.isDirectionalLight){const P=e.get(y);if(P.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){const N=y.shadow,H=t.get(y);H.shadowIntensity=N.intensity,H.shadowBias=N.bias,H.shadowNormalBias=N.normalBias,H.shadowRadius=N.radius,H.shadowMapSize=N.mapSize,n.directionalShadow[m]=H,n.directionalShadowMap[m]=V,n.directionalShadowMatrix[m]=y.shadow.matrix,R++}n.directional[m]=P,m++}else if(y.isSpotLight){const P=e.get(y);P.position.setFromMatrixPosition(y.matrixWorld),P.color.copy(C).multiplyScalar(z),P.distance=k,P.coneCos=Math.cos(y.angle),P.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),P.decay=y.decay,n.spot[M]=P;const N=y.shadow;if(y.map&&(n.spotLightMap[E]=y.map,E++,N.updateMatrices(y),y.castShadow&&F++),n.spotLightMatrix[M]=N.matrix,y.castShadow){const H=t.get(y);H.shadowIntensity=N.intensity,H.shadowBias=N.bias,H.shadowNormalBias=N.normalBias,H.shadowRadius=N.radius,H.shadowMapSize=N.mapSize,n.spotShadow[M]=H,n.spotShadowMap[M]=V,v++}M++}else if(y.isRectAreaLight){const P=e.get(y);P.color.copy(C).multiplyScalar(z),P.halfWidth.set(y.width*.5,0,0),P.halfHeight.set(0,y.height*.5,0),n.rectArea[w]=P,w++}else if(y.isPointLight){const P=e.get(y);if(P.color.copy(y.color).multiplyScalar(y.intensity),P.distance=y.distance,P.decay=y.decay,y.castShadow){const N=y.shadow,H=t.get(y);H.shadowIntensity=N.intensity,H.shadowBias=N.bias,H.shadowNormalBias=N.normalBias,H.shadowRadius=N.radius,H.shadowMapSize=N.mapSize,H.shadowCameraNear=N.camera.near,H.shadowCameraFar=N.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=y.shadow.matrix,b++}n.point[g]=P,g++}else if(y.isHemisphereLight){const P=e.get(y);P.skyColor.copy(y.color).multiplyScalar(z),P.groundColor.copy(y.groundColor).multiplyScalar(z),n.hemi[T]=P,T++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Me.LTC_FLOAT_1,n.rectAreaLTC2=Me.LTC_FLOAT_2):(n.rectAreaLTC1=Me.LTC_HALF_1,n.rectAreaLTC2=Me.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;const O=n.hash;(O.sunLength!==f||O.directionalLength!==m||O.pointLength!==g||O.spotLength!==M||O.rectAreaLength!==w||O.hemiLength!==T||O.numSunShadows!==p||O.numDirectionalShadows!==R||O.numPointShadows!==b||O.numSpotShadows!==v||O.numSpotMaps!==E||O.numLightProbes!==I)&&(n.sun.length=f,n.directional.length=m,n.spot.length=M,n.rectArea.length=w,n.point.length=g,n.hemi.length=T,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=R,n.directionalShadowMap.length=R,n.directionalShadowMatrix.length=R,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+E-F,n.spotLightMap.length=E,n.numSpotLightShadowsWithMaps=F,n.numLightProbes=I,O.sunLength=f,O.directionalLength=m,O.pointLength=g,O.spotLength=M,O.rectAreaLength=w,O.hemiLength=T,O.numSunShadows=p,O.numDirectionalShadows=R,O.numPointShadows=b,O.numSpotShadows=v,O.numSpotMaps=E,O.numLightProbes=I,n.version=uM++)}function l(c,h){let u=0,d=0,f=0,p=0,_=0,m=0;const g=h.matrixWorldInverse;for(let M=0,w=c.length;M<w;M++){const T=c[M];if(T.isSunLight){const R=n.sun[u];R.direction.setFromMatrixPosition(T.matrixWorld),R.direction.transformDirection(g),u++}else if(T.isDirectionalLight){const R=n.directional[d];R.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),d++}else if(T.isSpotLight){const R=n.spot[p];R.position.setFromMatrixPosition(T.matrixWorld),R.position.applyMatrix4(g),R.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(g),p++}else if(T.isRectAreaLight){const R=n.rectArea[_];R.position.setFromMatrixPosition(T.matrixWorld),R.position.applyMatrix4(g),a.identity(),r.copy(T.matrixWorld),r.premultiply(g),a.extractRotation(r),R.halfWidth.set(T.width*.5,0,0),R.halfHeight.set(0,T.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),_++}else if(T.isPointLight){const R=n.point[f];R.position.setFromMatrixPosition(T.matrixWorld),R.position.applyMatrix4(g),f++}else if(T.isHemisphereLight){const R=n.hemi[m];R.direction.setFromMatrixPosition(T.matrixWorld),R.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function Oh(i){const e=new fM(i),t=[],n=[],s=[];function r(u){h.camera=u,t.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):t.push(u)}function o(u){n.push(u)}function l(){e.setup(t),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){e.setupView(t,u)}const h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function pM(i){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Oh(i),e.set(s,[o])):r>=a.length?(o=new Oh(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}const mM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,vM=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],_M=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],Bh=new $e,Qs=new G,wo=new G;function MM(i,e,t){let n=new yr;const s=new Ye,r=new Ye,a=new pt,o=new nm,l=new im,c={},h=t.maxTextureSize,u={[ki]:dn,[dn]:ki,[Nn]:Nn},d=new xi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ye},radius:{value:4}},vertexShader:mM,fragmentShader:gM}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const p=new nn;p.setAttribute("position",new Nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Ct(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lr;let g=this.type;this.render=function(b,v,E){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||b.length===0)return;this.type===bf&&(Le("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=lr);const F=i.getRenderTarget(),I=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),W=i.state;W.setBlending(ys),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);const j=g!==this.type;j&&v.traverse(function(y){y.material&&(Array.isArray(y.material)?y.material.forEach(C=>C.needsUpdate=!0):y.material.needsUpdate=!0)});for(let y=0,C=b.length;y<C;y++){const z=b[y],k=z.shadow;if(k===void 0){Le("WebGLShadowMap:",z,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);const V=k.getFrameExtents();s.multiply(V),r.copy(k.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/V.x),s.x=r.x*V.x,k.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/V.y),s.y=r.y*V.y,k.mapSize.y=r.y));const P=i.state.buffers.depth.getReversed();if(k.camera._reversedDepth=P,k.map===null||j===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===tr){if(z.isPointLight){Le("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Jn(s.x,s.y,{format:es,type:ti,minFilter:Wt,magFilter:Wt,generateMipmaps:!1}),k.map.texture.name=z.name+".shadowMap",k.map.depthTexture=new Is(s.x,s.y,vn),k.map.depthTexture.name=z.name+".shadowMapDepth",k.map.depthTexture.format=Fi,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=kt,k.map.depthTexture.magFilter=kt}else z.isPointLight?(k.map=new Ql(s.x),k.map.depthTexture=new qu(s.x,ei)):(k.map=new Jn(s.x,s.y),k.map.depthTexture=new Is(s.x,s.y,ei)),k.map.depthTexture.name=z.name+".shadowMap",k.map.depthTexture.format=Fi,this.type===lr?(k.map.depthTexture.compareFunction=P?Du:Iu,k.map.depthTexture.minFilter=Wt,k.map.depthTexture.magFilter=Wt):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=kt,k.map.depthTexture.magFilter=kt);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==s.x||k.map.height!==s.y)&&k.map.setSize(s.x,s.y);const N=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();z.isPointLight!==!0&&k.updateMatrices(z,E);const H=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:E.layers;for(let se=0;se<N;se++){const Z=k.getCamera(se);if(z.isPointLight){const D=k.camera,K=k.matrix,re=z.distance||D.far;re!==D.far&&(D.far=re,D.updateProjectionMatrix()),Qs.setFromMatrixPosition(z.matrixWorld),D.position.copy(Qs),wo.copy(D.position),wo.add(vM[se]),D.up.copy(_M[se]),D.lookAt(wo),D.updateMatrixWorld(),K.makeTranslation(-Qs.x,-Qs.y,-Qs.z),Bh.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Bh,D.coordinateSystem,D.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)i.setRenderTarget(k.map,se),i.clear();else{se===0&&(i.setRenderTarget(k.map),i.clear());const D=k.getViewport(se);a.set(r.x*D.x,r.y*D.y,r.x*D.z,r.y*D.w),W.viewport(a)}n=k.getFrustum(se),T(v,E,Z,z,H,this.type)}k.isPointLightShadow!==!0&&this.type===tr&&M(k,E),k.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(F,I,O)};function M(b,v){const E=e.update(_);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new Jn(s.x,s.y,{format:es,type:ti}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(v,null,E,d,_,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(v,null,E,f,_,null)}function w(b,v,E,F){let I=null;const O=E.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(O!==void 0)I=O;else if(I=E.isPointLight===!0?l:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){const W=I.uuid,j=v.uuid;let y=c[W];y===void 0&&(y={},c[W]=y);let C=y[j];C===void 0&&(C=I.clone(),y[j]=C,v.addEventListener("dispose",R)),I=C}if(I.visible=v.visible,I.wireframe=v.wireframe,F===tr?I.side=v.shadowSide!==null?v.shadowSide:v.side:I.side=v.shadowSide!==null?v.shadowSide:u[v.side],I.alphaMap=v.alphaMap,I.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,I.map=v.map,I.clipShadows=v.clipShadows,I.clippingPlanes=v.clippingPlanes,I.clipIntersection=v.clipIntersection,I.displacementMap=v.displacementMap,I.displacementScale=v.displacementScale,I.displacementBias=v.displacementBias,I.wireframeLinewidth=v.wireframeLinewidth,I.linewidth=v.linewidth,E.isPointLight===!0&&I.isMeshDistanceMaterial===!0){const W=i.properties.get(I);W.light=E}return I}function T(b,v,E,F,I,O){if(b.visible===!1)return;if(b.layers.test(I)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&O===tr)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,b.matrixWorld);const y=e.update(b),C=b.material;if(Array.isArray(C)){const z=y.groups;for(let k=0,V=z.length;k<V;k++){const P=z[k],N=C[P.materialIndex];if(N&&N.visible){const H=w(b,N,F,O);b.onBeforeShadow(i,b,v,E,y,H,P),i.renderBufferDirect(E,null,y,H,b,P),b.onAfterShadow(i,b,v,E,y,H,P)}}}else if(C.visible){const z=w(b,C,F,O);b.onBeforeShadow(i,b,v,E,y,z,null),i.renderBufferDirect(E,null,y,z,b,null),b.onAfterShadow(i,b,v,E,y,z,null)}}const j=b.children;for(let y=0,C=j.length;y<C;y++)T(j[y],v,E,F,I,O)}function R(b){b.target.removeEventListener("dispose",R);for(const E in c){const F=c[E],I=b.target.uuid;I in F&&(F[I].dispose(),delete F[I])}}}function xM(i,e){function t(){let L=!1;const te=new pt;let J=null;const fe=new pt(0,0,0,0);return{setMask:function(ce){J!==ce&&!L&&(i.colorMask(ce,ce,ce,ce),J=ce)},setLocked:function(ce){L=ce},setClear:function(ce,ue,Ce,qe,le){le===!0&&(ce*=qe,ue*=qe,Ce*=qe),te.set(ce,ue,Ce,qe),fe.equals(te)===!1&&(i.clearColor(ce,ue,Ce,qe),fe.copy(te))},reset:function(){L=!1,J=null,fe.set(-1,0,0,0)}}}function n(){let L=!1,te=!1,J=null,fe=null,ce=null;return{setReversed:function(ue){if(te!==ue){const Ce=e.get("EXT_clip_control");ue?Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.ZERO_TO_ONE_EXT):Ce.clipControlEXT(Ce.LOWER_LEFT_EXT,Ce.NEGATIVE_ONE_TO_ONE_EXT),te=ue;const qe=ce;ce=null,this.setClear(qe)}},getReversed:function(){return te},setTest:function(ue){ue?ie(i.DEPTH_TEST):be(i.DEPTH_TEST)},setMask:function(ue){J!==ue&&!L&&(i.depthMask(ue),J=ue)},setFunc:function(ue){if(te&&(ue=rp[ue]),fe!==ue){switch(ue){case Do:i.depthFunc(i.NEVER);break;case No:i.depthFunc(i.ALWAYS);break;case Uo:i.depthFunc(i.LESS);break;case pr:i.depthFunc(i.LEQUAL);break;case zo:i.depthFunc(i.EQUAL);break;case ko:i.depthFunc(i.GEQUAL);break;case Fo:i.depthFunc(i.GREATER);break;case Oo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}fe=ue}},setLocked:function(ue){L=ue},setClear:function(ue){ce!==ue&&(ce=ue,te&&(ue=1-ue),i.clearDepth(ue))},reset:function(){L=!1,J=null,fe=null,ce=null,te=!1}}}function s(){let L=!1,te=null,J=null,fe=null,ce=null,ue=null,Ce=null,qe=null,le=null;return{setTest:function(De){L||(De?ie(i.STENCIL_TEST):be(i.STENCIL_TEST))},setMask:function(De){te!==De&&!L&&(i.stencilMask(De),te=De)},setFunc:function(De,Ge,_e){(J!==De||fe!==Ge||ce!==_e)&&(i.stencilFunc(De,Ge,_e),J=De,fe=Ge,ce=_e)},setOp:function(De,Ge,_e){(ue!==De||Ce!==Ge||qe!==_e)&&(i.stencilOp(De,Ge,_e),ue=De,Ce=Ge,qe=_e)},setLocked:function(De){L=De},setClear:function(De){le!==De&&(i.clearStencil(De),le=De)},reset:function(){L=!1,te=null,J=null,fe=null,ce=null,ue=null,Ce=null,qe=null,le=null}}}const r=new t,a=new n,o=new s;let l={};const c=new WeakMap;let h={},u={},d={},f=new WeakMap,p=[],_=null,m=!1,g=null,M=null,w=null,T=null,R=null,b=null,v=null,E=new Ie(0,0,0),F=0,I=!1,O=null,W=null,j=null,y=null,C=null;const z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,V=0;const P=i.getParameter(i.VERSION);P.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(P)[1]),k=V>=1):P.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),k=V>=2);let N=null,H={};const se=i.getParameter(i.SCISSOR_BOX),Z=i.getParameter(i.VIEWPORT),D=new pt().fromArray(se),K=new pt().fromArray(Z);function re(L,te,J,fe){const ce=new Uint8Array(4),ue=i.createTexture();i.bindTexture(L,ue),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ce=0;Ce<J;Ce++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(te,0,i.RGBA,1,1,fe,0,i.RGBA,i.UNSIGNED_BYTE,ce):i.texImage2D(te+Ce,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ce);return ue}const oe={};oe[i.TEXTURE_2D]=re(i.TEXTURE_2D,i.TEXTURE_2D,1),oe[i.TEXTURE_CUBE_MAP]=re(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[i.TEXTURE_2D_ARRAY]=re(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),oe[i.TEXTURE_3D]=re(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ie(i.DEPTH_TEST),a.setFunc(pr),ht(!1),it(bc),ie(i.CULL_FACE),Ve(ys);function ie(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function be(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function Ae(L,te){return d[L]!==te?(i.bindFramebuffer(L,te),d[L]=te,L===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=te),L===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=te),!0):!1}function xe(L,te){let J=p,fe=!1;if(L){J=f.get(te),J===void 0&&(J=[],f.set(te,J));const ce=L.textures;if(J.length!==ce.length||J[0]!==i.COLOR_ATTACHMENT0){for(let ue=0,Ce=ce.length;ue<Ce;ue++)J[ue]=i.COLOR_ATTACHMENT0+ue;J.length=ce.length,fe=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,fe=!0);fe&&i.drawBuffers(J)}function ke(L){return _!==L?(i.useProgram(L),_=L,!0):!1}const Xe={[vs]:i.FUNC_ADD,[Ef]:i.FUNC_SUBTRACT,[wf]:i.FUNC_REVERSE_SUBTRACT};Xe[Af]=i.MIN,Xe[Rf]=i.MAX;const Pe={[Cf]:i.ZERO,[Lf]:i.ONE,[Pf]:i.SRC_COLOR,[pu]:i.SRC_ALPHA,[kf]:i.SRC_ALPHA_SATURATE,[Uf]:i.DST_COLOR,[Df]:i.DST_ALPHA,[If]:i.ONE_MINUS_SRC_COLOR,[mu]:i.ONE_MINUS_SRC_ALPHA,[zf]:i.ONE_MINUS_DST_COLOR,[Nf]:i.ONE_MINUS_DST_ALPHA,[Ff]:i.CONSTANT_COLOR,[Of]:i.ONE_MINUS_CONSTANT_COLOR,[Bf]:i.CONSTANT_ALPHA,[Hf]:i.ONE_MINUS_CONSTANT_ALPHA};function Ve(L,te,J,fe,ce,ue,Ce,qe,le,De){if(L===ys){m===!0&&(be(i.BLEND),m=!1);return}if(m===!1&&(ie(i.BLEND),m=!0),L!==Tf){if(L!==g||De!==I){if((M!==vs||R!==vs)&&(i.blendEquation(i.FUNC_ADD),M=vs,R=vs),De)switch(L){case cr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Tc:i.blendFunc(i.ONE,i.ONE);break;case Ec:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case wc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ze("WebGLState: Invalid blending: ",L);break}else switch(L){case cr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Tc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ec:ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wc:ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ze("WebGLState: Invalid blending: ",L);break}w=null,T=null,b=null,v=null,E.set(0,0,0),F=0,g=L,I=De}return}ce=ce||te,ue=ue||J,Ce=Ce||fe,(te!==M||ce!==R)&&(i.blendEquationSeparate(Xe[te],Xe[ce]),M=te,R=ce),(J!==w||fe!==T||ue!==b||Ce!==v)&&(i.blendFuncSeparate(Pe[J],Pe[fe],Pe[ue],Pe[Ce]),w=J,T=fe,b=ue,v=Ce),(qe.equals(E)===!1||le!==F)&&(i.blendColor(qe.r,qe.g,qe.b,le),E.copy(qe),F=le),g=L,I=!1}function tt(L,te){L.side===Nn?be(i.CULL_FACE):ie(i.CULL_FACE);let J=L.side===dn;te&&(J=!J),ht(J),L.blending===cr&&L.transparent===!1?Ve(ys):Ve(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);const fe=L.stencilWrite;o.setTest(fe),fe&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),St(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ie(i.SAMPLE_ALPHA_TO_COVERAGE):be(i.SAMPLE_ALPHA_TO_COVERAGE)}function ht(L){O!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),O=L)}function it(L){L!==yf?(ie(i.CULL_FACE),L!==W&&(L===bc?i.cullFace(i.BACK):L===Sf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):be(i.CULL_FACE),W=L}function Yt(L){L!==j&&(k&&i.lineWidth(L),j=L)}function St(L,te,J){L?(ie(i.POLYGON_OFFSET_FILL),(y!==te||C!==J)&&(y=te,C=J,a.getReversed()&&(te=-te,J=-J),i.polygonOffset(te,J))):be(i.POLYGON_OFFSET_FILL)}function Bt(L){L?ie(i.SCISSOR_TEST):be(i.SCISSOR_TEST)}function Lt(L){L===void 0&&(L=i.TEXTURE0+z-1),N!==L&&(i.activeTexture(L),N=L)}function At(L,te,J){J===void 0&&(N===null?J=i.TEXTURE0+z-1:J=N);let fe=H[J];fe===void 0&&(fe={type:void 0,texture:void 0},H[J]=fe),(fe.type!==L||fe.texture!==te)&&(N!==J&&(i.activeTexture(J),N=J),i.bindTexture(L,te||oe[L]),fe.type=L,fe.texture=te)}function B(){const L=H[N];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function jt(){try{i.compressedTexImage2D(...arguments)}catch(L){ze("WebGLState:",L)}}function ut(){try{i.compressedTexImage3D(...arguments)}catch(L){ze("WebGLState:",L)}}function mt(){try{i.texSubImage2D(...arguments)}catch(L){ze("WebGLState:",L)}}function ve(){try{i.texSubImage3D(...arguments)}catch(L){ze("WebGLState:",L)}}function Ut(){try{i.compressedTexSubImage2D(...arguments)}catch(L){ze("WebGLState:",L)}}function Ue(){try{i.compressedTexSubImage3D(...arguments)}catch(L){ze("WebGLState:",L)}}function Fe(){try{i.texStorage2D(...arguments)}catch(L){ze("WebGLState:",L)}}function A(){try{i.texStorage3D(...arguments)}catch(L){ze("WebGLState:",L)}}function x(){try{i.texImage2D(...arguments)}catch(L){ze("WebGLState:",L)}}function X(){try{i.texImage3D(...arguments)}catch(L){ze("WebGLState:",L)}}function ae(L){return u[L]!==void 0?u[L]:i.getParameter(L)}function ne(L,te){u[L]!==te&&(i.pixelStorei(L,te),u[L]=te)}function he(L){D.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),D.copy(L))}function me(L){K.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),K.copy(L))}function Q(L,te){let J=c.get(te);J===void 0&&(J=new WeakMap,c.set(te,J));let fe=J.get(L);fe===void 0&&(fe=i.getUniformBlockIndex(te,L.name),i.uniformBlockBinding(te,fe,fe),J.set(L,fe))}function ee(L,te,J){const ce=c.get(te).get(L);l[ce]!==J&&(i.bindBufferBase(i.UNIFORM_BUFFER,ce,J),l[ce]=J)}function de(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},N=null,H={},d={},l={},f=new WeakMap,p=[],_=null,m=!1,g=null,M=null,w=null,T=null,R=null,b=null,v=null,E=new Ie(0,0,0),F=0,I=!1,O=null,W=null,j=null,y=null,C=null,D.set(0,0,i.canvas.width,i.canvas.height),K.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ie,disable:be,bindFramebuffer:Ae,drawBuffers:xe,useProgram:ke,setBlending:Ve,setMaterial:tt,setFlipSided:ht,setCullFace:it,setLineWidth:Yt,setPolygonOffset:St,setScissorTest:Bt,activeTexture:Lt,bindTexture:At,unbindTexture:B,compressedTexImage2D:jt,compressedTexImage3D:ut,texImage2D:x,texImage3D:X,pixelStorei:ne,getParameter:ae,updateUBOMapping:Q,uniformBlockBinding:ee,texStorage2D:Fe,texStorage3D:A,texSubImage2D:mt,texSubImage3D:ve,compressedTexSubImage2D:Ut,compressedTexSubImage3D:Ue,scissor:he,viewport:me,reset:de}}function yM(i,e,t,n,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ye,h=new WeakMap,u=new Set;let d;const f=new WeakMap,p=new Set,_=new FinalizationRegistry(A=>p.delete(A));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,x){return m?new OffscreenCanvas(A,x):xr("canvas")}function M(A,x,X){let ae=1;const ne=Fe(A);if((ne.width>X||ne.height>X)&&(ae=X/Math.max(ne.width,ne.height)),ae<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const he=Math.floor(ae*ne.width),me=Math.floor(ae*ne.height);d===void 0&&(d=g(he,me));const Q=x?g(he,me):d;return Q.width=he,Q.height=me,Q.getContext("2d").drawImage(A,0,0,he,me),Le("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+he+"x"+me+")."),Q}else return"data"in A&&Le("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),A;return A}function w(A){return A.generateMipmaps}function T(A){i.generateMipmap(A)}function R(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(A,x,X,ae,ne,he=!1){if(A!==null){if(i[A]!==void 0)return i[A];Le("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let me;ae&&(me=e.get("EXT_texture_norm16"),me||Le("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=x;if(x===i.RED&&(X===i.FLOAT&&(Q=i.R32F),X===i.HALF_FLOAT&&(Q=i.R16F),X===i.UNSIGNED_BYTE&&(Q=i.R8),X===i.UNSIGNED_SHORT&&me&&(Q=me.R16_EXT),X===i.SHORT&&me&&(Q=me.R16_SNORM_EXT)),x===i.RED_INTEGER&&(X===i.UNSIGNED_BYTE&&(Q=i.R8UI),X===i.UNSIGNED_SHORT&&(Q=i.R16UI),X===i.UNSIGNED_INT&&(Q=i.R32UI),X===i.BYTE&&(Q=i.R8I),X===i.SHORT&&(Q=i.R16I),X===i.INT&&(Q=i.R32I)),x===i.RG&&(X===i.FLOAT&&(Q=i.RG32F),X===i.HALF_FLOAT&&(Q=i.RG16F),X===i.UNSIGNED_BYTE&&(Q=i.RG8),X===i.UNSIGNED_SHORT&&me&&(Q=me.RG16_EXT),X===i.SHORT&&me&&(Q=me.RG16_SNORM_EXT)),x===i.RG_INTEGER&&(X===i.UNSIGNED_BYTE&&(Q=i.RG8UI),X===i.UNSIGNED_SHORT&&(Q=i.RG16UI),X===i.UNSIGNED_INT&&(Q=i.RG32UI),X===i.BYTE&&(Q=i.RG8I),X===i.SHORT&&(Q=i.RG16I),X===i.INT&&(Q=i.RG32I)),x===i.RGB_INTEGER&&(X===i.UNSIGNED_BYTE&&(Q=i.RGB8UI),X===i.UNSIGNED_SHORT&&(Q=i.RGB16UI),X===i.UNSIGNED_INT&&(Q=i.RGB32UI),X===i.BYTE&&(Q=i.RGB8I),X===i.SHORT&&(Q=i.RGB16I),X===i.INT&&(Q=i.RGB32I)),x===i.RGBA_INTEGER&&(X===i.UNSIGNED_BYTE&&(Q=i.RGBA8UI),X===i.UNSIGNED_SHORT&&(Q=i.RGBA16UI),X===i.UNSIGNED_INT&&(Q=i.RGBA32UI),X===i.BYTE&&(Q=i.RGBA8I),X===i.SHORT&&(Q=i.RGBA16I),X===i.INT&&(Q=i.RGBA32I)),x===i.RGB&&(X===i.UNSIGNED_SHORT&&me&&(Q=me.RGB16_EXT),X===i.SHORT&&me&&(Q=me.RGB16_SNORM_EXT),X===i.UNSIGNED_INT_5_9_9_9_REV&&(Q=i.RGB9_E5),X===i.UNSIGNED_INT_10F_11F_11F_REV&&(Q=i.R11F_G11F_B10F)),x===i.RGBA){const ee=he?Ma:je.getTransfer(ne);X===i.FLOAT&&(Q=i.RGBA32F),X===i.HALF_FLOAT&&(Q=i.RGBA16F),X===i.UNSIGNED_BYTE&&(Q=ee===lt?i.SRGB8_ALPHA8:i.RGBA8),X===i.UNSIGNED_SHORT&&me&&(Q=me.RGBA16_EXT),X===i.SHORT&&me&&(Q=me.RGBA16_SNORM_EXT),X===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),X===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function v(A,x){let X;return A?x===null||x===ei||x===Ls?X=i.DEPTH24_STENCIL8:x===vn?X=i.DEPTH32F_STENCIL8:x===gr&&(X=i.DEPTH24_STENCIL8,Le("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===ei||x===Ls?X=i.DEPTH_COMPONENT24:x===vn?X=i.DEPTH_COMPONENT32F:x===gr&&(X=i.DEPTH_COMPONENT16),X}function E(A,x){return w(A)===!0||A.isFramebufferTexture&&A.minFilter!==kt&&A.minFilter!==Wt?Math.log2(Math.max(x.width,x.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?x.mipmaps.length:1}function F(A){const x=new WeakRef(A);n.get(A).__ref=x,p.add(x),_.register(A,x,x)}function I(A){const x=n.get(A).__ref;x!==void 0&&(p.delete(x),_.unregister(x))}function O(A){j(A.target)}function W(A){y(A.target)}function j(A){A.removeEventListener("dispose",O),I(A),z(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&u.delete(A)}function y(A){A.removeEventListener("dispose",W),I(A),V(A)}function C(){for(const A of p){const x=A.deref();x!==void 0&&(x.isRenderTarget===!0?y(x):j(x))}p.clear(),u.clear()}function z(A){const x=n.get(A);if(x.__webglInit===void 0)return;const X=A.source,ae=f.get(X);if(ae){const ne=ae[x.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&k(A),Object.keys(ae).length===0&&f.delete(X)}n.remove(A)}function k(A){const x=n.get(A);i.deleteTexture(x.__webglTexture);const X=A.source,ae=f.get(X);delete ae[x.__cacheKey],a.memory.textures--}function V(A){const x=n.get(A);x.__depthDisposeCallback&&x.__depthDisposeCallback();const X=A.depthTexture;if(X&&X.renderTarget===A&&j(X),A.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(x.__webglFramebuffer[ne]))for(let he=0;he<x.__webglFramebuffer[ne].length;he++)i.deleteFramebuffer(x.__webglFramebuffer[ne][he]);else i.deleteFramebuffer(x.__webglFramebuffer[ne]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[ne])}else{if(Array.isArray(x.__webglFramebuffer))for(let ne=0;ne<x.__webglFramebuffer.length;ne++)i.deleteFramebuffer(x.__webglFramebuffer[ne]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let ne=0;ne<x.__webglColorRenderbuffer.length;ne++)x.__webglColorRenderbuffer[ne]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[ne]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const ae=A.textures;for(let ne=0,he=ae.length;ne<he;ne++){const me=n.get(ae[ne]);me.__webglTexture&&(i.deleteTexture(me.__webglTexture),a.memory.textures--),n.remove(ae[ne])}n.remove(A)}let P=0;function N(){P=0}function H(){return P}function se(A){P=A}function Z(){const A=P;return A>=s.maxTextures&&Le("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),P+=1,A}function D(A){const x=[];return x.push(A.wrapS),x.push(A.wrapT),x.push(A.wrapR||0),x.push(A.magFilter),x.push(A.minFilter),x.push(A.anisotropy),x.push(A.internalFormat),x.push(A.format),x.push(A.type),x.push(A.generateMipmaps),x.push(A.mipmapsAutoUpdate),x.push(A.premultiplyAlpha),x.push(A.flipY),x.push(A.unpackAlignment),x.push(A.colorSpace),x.join()}function K(A,x){const X=n.get(A);if(A.isVideoTexture&&Ut(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&X.__version!==A.version){const ae=A.image;if(ae===null)Le("WebGLRenderer: Texture marked for update but no image data found.");else if(ae.complete===!1)Le("WebGLRenderer: Texture marked for update but image is incomplete");else{tt(X,A,x);return}}else A.isExternalTexture&&(X.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,X.__webglTexture,i.TEXTURE0+x)}function re(A,x){const X=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&X.__version!==A.version){tt(X,A,x);return}else A.isExternalTexture&&(X.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,X.__webglTexture,i.TEXTURE0+x)}function oe(A,x){const X=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&X.__version!==A.version){tt(X,A,x);return}t.bindTexture(i.TEXTURE_3D,X.__webglTexture,i.TEXTURE0+x)}function ie(A,x){const X=n.get(A);if(A.version>0&&X.__version!==A.version){ht(X,A,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+x)}const be={[Cs]:i.REPEAT,[Yn]:i.CLAMP_TO_EDGE,[ma]:i.MIRRORED_REPEAT},Ae={[kt]:i.NEAREST,[Tu]:i.NEAREST_MIPMAP_NEAREST,[nr]:i.NEAREST_MIPMAP_LINEAR,[Wt]:i.LINEAR,[oa]:i.LINEAR_MIPMAP_NEAREST,[jn]:i.LINEAR_MIPMAP_LINEAR},xe={[Yf]:i.NEVER,[Nu]:i.ALWAYS,[jf]:i.LESS,[Iu]:i.LEQUAL,[Jf]:i.EQUAL,[Du]:i.GEQUAL,[Qf]:i.GREATER,[ep]:i.NOTEQUAL};function ke(A,x){if(x.type===vn&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===Wt||x.magFilter===oa||x.magFilter===nr||x.magFilter===jn||x.minFilter===Wt||x.minFilter===oa||x.minFilter===nr||x.minFilter===jn)&&Le("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,be[x.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,be[x.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,be[x.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,Ae[x.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,Ae[x.minFilter]),x.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,xe[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===kt||x.minFilter!==nr&&x.minFilter!==jn||x.type===vn&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const X=e.get("EXT_texture_filter_anisotropic");i.texParameterf(A,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Xe(A,x){let X=!1;A.__webglInit===void 0&&(A.__webglInit=!0,x.addEventListener("dispose",O),F(x));const ae=x.source;let ne=f.get(ae);ne===void 0&&(ne={},f.set(ae,ne));const he=D(x);if(he!==A.__cacheKey){ne[he]===void 0&&(ne[he]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,X=!0),ne[he].usedTimes++;const me=ne[A.__cacheKey];me!==void 0&&(ne[A.__cacheKey].usedTimes--,me.usedTimes===0&&k(x)),A.__cacheKey=he,A.__webglTexture=ne[he].texture}return X}function Pe(A,x,X){return Math.floor(Math.floor(A/X)/x)}function Ve(A,x,X,ae){const he=A.updateRanges;if(he.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,X,ae,x.data);else{he.sort((L,te)=>L.start-te.start);let me=0;for(let L=1;L<he.length;L++){const te=he[me],J=he[L],fe=te.start+te.count,ce=Pe(J.start,x.width,4),ue=Pe(te.start,x.width,4);J.start<=fe+1&&ce===ue&&Pe(J.start+J.count-1,x.width,4)===ce?te.count=Math.max(te.count,J.start+J.count-te.start):(++me,he[me]=J)}he.length=me+1;const Q=t.getParameter(i.UNPACK_ROW_LENGTH),ee=t.getParameter(i.UNPACK_SKIP_PIXELS),de=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let L=0,te=he.length;L<te;L++){const J=he[L],fe=Math.floor(J.start/4),ce=Math.ceil(J.count/4),ue=fe%x.width,Ce=Math.floor(fe/x.width),qe=ce,le=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ce),t.texSubImage2D(i.TEXTURE_2D,0,ue,Ce,qe,le,X,ae,x.data)}A.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Q),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ee),t.pixelStorei(i.UNPACK_SKIP_ROWS,de)}}function tt(A,x,X){let ae=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(ae=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(ae=i.TEXTURE_3D);const ne=Xe(A,x),he=x.source;t.bindTexture(ae,A.__webglTexture,i.TEXTURE0+X);const me=n.get(he);if(he.version!==me.__version||ne===!0){if(t.activeTexture(i.TEXTURE0+X),(typeof ImageBitmap<"u"&&x.image instanceof ImageBitmap)===!1){const le=je.getPrimaries(je.workingColorSpace),De=x.colorSpace===Ni?null:je.getPrimaries(x.colorSpace),Ge=x.colorSpace===Ni||le===De?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge)}t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment);let ee=M(x.image,!1,s.maxTextureSize);ee=Ue(x,ee);const de=r.convert(x.format,x.colorSpace),L=r.convert(x.type);let te=b(x.internalFormat,de,L,x.normalized,x.colorSpace,x.isVideoTexture);ke(ae,x);let J;const fe=x.mipmaps,ce=x.isVideoTexture!==!0,ue=me.__version===void 0||ne===!0,Ce=he.dataReady,qe=E(x,ee);if(x.isDepthTexture)te=v(x.format===Ui,x.type),ue&&(ce?t.texStorage2D(i.TEXTURE_2D,1,te,ee.width,ee.height):t.texImage2D(i.TEXTURE_2D,0,te,ee.width,ee.height,0,de,L,null));else if(x.isDataTexture)if(fe.length>0){ce&&ue&&t.texStorage2D(i.TEXTURE_2D,qe,te,fe[0].width,fe[0].height);for(let le=0,De=fe.length;le<De;le++)J=fe[le],ce?Ce&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,J.width,J.height,de,L,J.data):t.texImage2D(i.TEXTURE_2D,le,te,J.width,J.height,0,de,L,J.data);x.generateMipmaps=!1}else ce?(ue&&t.texStorage2D(i.TEXTURE_2D,qe,te,ee.width,ee.height),Ce&&Ve(x,ee,de,L)):t.texImage2D(i.TEXTURE_2D,0,te,ee.width,ee.height,0,de,L,ee.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){ce&&ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,qe,te,fe[0].width,fe[0].height,ee.depth);for(let le=0,De=fe.length;le<De;le++)if(J=fe[le],x.format!==wn)if(de!==null)if(ce){if(Ce)if(x.layerUpdates.size>0){const Ge=Mh(J.width,J.height,x.format,x.type);for(const _e of x.layerUpdates){const ot=J.data.subarray(_e*Ge/J.data.BYTES_PER_ELEMENT,(_e+1)*Ge/J.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,_e,J.width,J.height,1,de,ot)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,J.width,J.height,ee.depth,de,J.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,le,te,J.width,J.height,ee.depth,0,J.data,0,0);else Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?Ce&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,le,0,0,0,J.width,J.height,ee.depth,de,L,J.data):t.texImage3D(i.TEXTURE_2D_ARRAY,le,te,J.width,J.height,ee.depth,0,de,L,J.data);x.layerUpdates.size>0&&x.clearLayerUpdates()}else{ce&&ue&&t.texStorage2D(i.TEXTURE_2D,qe,te,fe[0].width,fe[0].height);for(let le=0,De=fe.length;le<De;le++)J=fe[le],x.format!==wn?de!==null?ce?Ce&&t.compressedTexSubImage2D(i.TEXTURE_2D,le,0,0,J.width,J.height,de,J.data):t.compressedTexImage2D(i.TEXTURE_2D,le,te,J.width,J.height,0,J.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?Ce&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,J.width,J.height,de,L,J.data):t.texImage2D(i.TEXTURE_2D,le,te,J.width,J.height,0,de,L,J.data)}else if(x.isDataArrayTexture)if(ce){if(ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,qe,te,ee.width,ee.height,ee.depth),Ce)if(x.layerUpdates.size>0){const le=Mh(ee.width,ee.height,x.format,x.type);for(const De of x.layerUpdates){const Ge=ee.data.subarray(De*le/ee.data.BYTES_PER_ELEMENT,(De+1)*le/ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,De,ee.width,ee.height,1,de,L,Ge)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,de,L,ee.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,te,ee.width,ee.height,ee.depth,0,de,L,ee.data);else if(x.isData3DTexture)ce?(ue&&t.texStorage3D(i.TEXTURE_3D,qe,te,ee.width,ee.height,ee.depth),Ce&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,de,L,ee.data)):t.texImage3D(i.TEXTURE_3D,0,te,ee.width,ee.height,ee.depth,0,de,L,ee.data);else if(x.isFramebufferTexture){if(ue)if(ce)t.texStorage2D(i.TEXTURE_2D,qe,te,ee.width,ee.height);else{let le=ee.width,De=ee.height;for(let Ge=0;Ge<qe;Ge++)t.texImage2D(i.TEXTURE_2D,Ge,te,le,De,0,de,L,null),le>>=1,De>>=1}}else if(x.isHTMLTexture){if("texElementImage2D"in i){const le=i.canvas;if(le.hasAttribute("layoutsubtree")||le.setAttribute("layoutsubtree","true"),ee.parentNode!==le){le.appendChild(ee),u.add(x),le.onpaint=De=>{const Ge=De.changedElements;for(const _e of u)Ge.includes(_e.image)&&(_e.needsUpdate=!0)},le.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ee);else{const Ge=i.RGBA,_e=i.RGBA,ot=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ge,_e,ot,ee)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(fe.length>0){if(ce&&ue){const le=Fe(fe[0]);t.texStorage2D(i.TEXTURE_2D,qe,te,le.width,le.height)}for(let le=0,De=fe.length;le<De;le++)J=fe[le],ce?Ce&&t.texSubImage2D(i.TEXTURE_2D,le,0,0,de,L,J):t.texImage2D(i.TEXTURE_2D,le,te,de,L,J);x.generateMipmaps=!1}else if(ce){if(ue){const le=Fe(ee);t.texStorage2D(i.TEXTURE_2D,qe,te,le.width,le.height)}Ce&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,de,L,ee)}else t.texImage2D(i.TEXTURE_2D,0,te,de,L,ee);w(x)&&x.mipmapsAutoUpdate===!0&&T(ae),me.__version=he.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function ht(A,x,X){if(x.image.length!==6)return;const ae=Xe(A,x),ne=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+X);const he=n.get(ne);if(ne.version!==he.__version||ae===!0){t.activeTexture(i.TEXTURE0+X);const me=je.getPrimaries(je.workingColorSpace),Q=x.colorSpace===Ni?null:je.getPrimaries(x.colorSpace),ee=x.colorSpace===Ni||me===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);const de=x.isCompressedTexture||x.image[0].isCompressedTexture,L=x.image[0]&&x.image[0].isDataTexture,te=[];for(let _e=0;_e<6;_e++)!de&&!L?te[_e]=M(x.image[_e],!0,s.maxCubemapSize):te[_e]=L?x.image[_e].image:x.image[_e],te[_e]=Ue(x,te[_e]);const J=te[0],fe=r.convert(x.format,x.colorSpace),ce=r.convert(x.type);let ue=b(x.internalFormat,fe,ce,x.normalized,x.colorSpace);const Ce=x.isVideoTexture!==!0,qe=he.__version===void 0||ae===!0,le=ne.dataReady;let De=E(x,J);ke(i.TEXTURE_CUBE_MAP,x);let Ge;if(x.isDepthTexture){if(ue=v(x.format===Ui,x.type),qe)if(Ce)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ue,J.width,J.height);else for(let _e=0;_e<6;_e++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ue,J.width,J.height,0,fe,ce,null)}else if(de){Ce&&qe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,De,ue,J.width,J.height);for(let _e=0;_e<6;_e++){Ge=te[_e].mipmaps;for(let ot=0;ot<Ge.length;ot++){const Ht=Ge[ot];x.format!==wn?fe!==null?Ce?le&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ot,0,0,Ht.width,Ht.height,fe,Ht.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ot,ue,Ht.width,Ht.height,0,Ht.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ce?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ot,0,0,Ht.width,Ht.height,fe,ce,Ht.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ot,ue,Ht.width,Ht.height,0,fe,ce,Ht.data)}}}else{if(Ge=x.mipmaps,Ce&&qe){Ge.length>0&&De++;const _e=Fe(te[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,De,ue,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(L){Ce?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,te[_e].width,te[_e].height,fe,ce,te[_e].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ue,te[_e].width,te[_e].height,0,fe,ce,te[_e].data);for(let ot=0;ot<Ge.length;ot++){const bi=Ge[ot].image[_e].image;Ce?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ot+1,0,0,bi.width,bi.height,fe,ce,bi.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ot+1,ue,bi.width,bi.height,0,fe,ce,bi.data)}}else{Ce?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,fe,ce,te[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ue,fe,ce,te[_e]);for(let ot=0;ot<Ge.length;ot++){const Ht=Ge[ot];Ce?le&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ot+1,0,0,fe,ce,Ht.image[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,ot+1,ue,fe,ce,Ht.image[_e])}}}w(x)&&x.mipmapsAutoUpdate===!0&&T(i.TEXTURE_CUBE_MAP),he.__version=ne.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function it(A,x,X,ae,ne,he){const me=r.convert(X.format,X.colorSpace),Q=r.convert(X.type),ee=b(X.internalFormat,me,Q,X.normalized,X.colorSpace),de=n.get(x),L=n.get(X);if(L.__renderTarget=x,!de.__hasExternalTextures){const te=Math.max(1,x.width>>he),J=Math.max(1,x.height>>he);ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?t.texImage3D(ne,he,ee,te,J,x.depth,0,me,Q,null):t.texImage2D(ne,he,ee,te,J,0,me,Q,null)}t.bindFramebuffer(i.FRAMEBUFFER,A),ve(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ae,ne,L.__webglTexture,0,mt(x)):(ne===i.TEXTURE_2D||ne>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ae,ne,L.__webglTexture,he),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Yt(A,x,X){if(i.bindRenderbuffer(i.RENDERBUFFER,A),x.depthBuffer){const ae=x.depthTexture,ne=ae&&ae.isDepthTexture?ae.type:null,he=v(x.stencilBuffer,ne),me=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ve(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt(x),he,x.width,x.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt(x),he,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,he,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,me,i.RENDERBUFFER,A)}else{const ae=x.textures;for(let ne=0;ne<ae.length;ne++){const he=ae[ne],me=r.convert(he.format,he.colorSpace),Q=r.convert(he.type),ee=b(he.internalFormat,me,Q,he.normalized,he.colorSpace);ve(x)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt(x),ee,x.width,x.height):X?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt(x),ee,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,ee,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function St(A,x,X){const ae=x.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,A),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ne=n.get(x.depthTexture);ne.__renderTarget=x;const he=ae?x.depthTexture.image[0]:x.depthTexture.image;(!ne.__webglTexture||he.width!==x.width||he.height!==x.height)&&(he.width=x.width,he.height=x.height,x.depthTexture.needsUpdate=!0),ae?ie(x.depthTexture,0):K(x.depthTexture,0);const me=ne.__webglTexture,Q=mt(x),ee=ae?i.TEXTURE_CUBE_MAP_POSITIVE_X+X:i.TEXTURE_2D,de=x.depthTexture.format===Ui?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(x.depthTexture.format===Fi)ve(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,ee,me,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,de,ee,me,0);else if(x.depthTexture.format===Ui)ve(x)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,de,ee,me,0,Q):i.framebufferTexture2D(i.FRAMEBUFFER,de,ee,me,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Bt(A){const x=n.get(A),X=A.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==A.depthTexture){const ae=A.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),ae){const ne=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,ae.removeEventListener("dispose",ne)};ae.addEventListener("dispose",ne),x.__depthDisposeCallback=ne}x.__boundDepthTexture=ae}if(A.depthTexture&&!x.__autoAllocateDepthBuffer)if(X)for(let ae=0;ae<6;ae++)St(x.__webglFramebuffer[ae],A,ae);else A.texture.mipmaps.length>0?St(x.__webglFramebuffer[0],A,0):St(x.__webglFramebuffer,A,0);else if(X){x.__webglDepthbuffer=[];for(let ae=0;ae<6;ae++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[ae]),x.__webglDepthbuffer[ae]===void 0)x.__webglDepthbuffer[ae]=i.createRenderbuffer(),Yt(x.__webglDepthbuffer[ae],A,!1);else{const ne=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=x.__webglDepthbuffer[ae];i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,he)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Yt(x.__webglDepthbuffer,A,!1);else{const ne=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,he=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,he),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,he)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Lt(A,x,X){const ae=n.get(A);x!==void 0&&it(ae.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),X!==void 0&&Bt(A)}function At(A){const x=A.texture,X=n.get(A),ae=n.get(x);A.addEventListener("dispose",W),F(A);const ne=A.textures,he=A.isWebGLCubeRenderTarget===!0,me=ne.length>1;if(me||(ae.__webglTexture===void 0&&(ae.__webglTexture=i.createTexture()),ae.__version=x.version,a.memory.textures++),he){X.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(x.mipmaps.length>0){X.__webglFramebuffer[Q]=[];for(let ee=0;ee<x.mipmaps.length;ee++)X.__webglFramebuffer[Q][ee]=i.createFramebuffer()}else X.__webglFramebuffer[Q]=i.createFramebuffer()}else{if(x.mipmaps.length>0){X.__webglFramebuffer=[];for(let Q=0;Q<x.mipmaps.length;Q++)X.__webglFramebuffer[Q]=i.createFramebuffer()}else X.__webglFramebuffer=i.createFramebuffer();if(me)for(let Q=0,ee=ne.length;Q<ee;Q++){const de=n.get(ne[Q]);de.__webglTexture===void 0&&(de.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&ve(A)===!1){X.__webglMultisampledFramebuffer=i.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let Q=0;Q<ne.length;Q++){const ee=ne[Q];X.__webglColorRenderbuffer[Q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,X.__webglColorRenderbuffer[Q]);const de=r.convert(ee.format,ee.colorSpace),L=r.convert(ee.type),te=b(ee.internalFormat,de,L,ee.normalized,ee.colorSpace,A.isXRRenderTarget===!0),J=mt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,J,te,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Q,i.RENDERBUFFER,X.__webglColorRenderbuffer[Q])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(X.__webglDepthRenderbuffer=i.createRenderbuffer(),Yt(X.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(he){t.bindTexture(i.TEXTURE_CUBE_MAP,ae.__webglTexture),ke(i.TEXTURE_CUBE_MAP,x);for(let Q=0;Q<6;Q++)if(x.mipmaps.length>0)for(let ee=0;ee<x.mipmaps.length;ee++)it(X.__webglFramebuffer[Q][ee],A,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ee);else it(X.__webglFramebuffer[Q],A,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);w(x)?T(i.TEXTURE_CUBE_MAP):x.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}else if(me){for(let Q=0,ee=ne.length;Q<ee;Q++){const de=ne[Q],L=n.get(de);let te=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(te=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(te,L.__webglTexture),ke(te,de),it(X.__webglFramebuffer,A,de,i.COLOR_ATTACHMENT0+Q,te,0),w(de)&&T(te)}t.unbindTexture()}else{let Q=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(Q=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Q,ae.__webglTexture),ke(Q,x),x.mipmaps.length>0)for(let ee=0;ee<x.mipmaps.length;ee++)it(X.__webglFramebuffer[ee],A,x,i.COLOR_ATTACHMENT0,Q,ee);else it(X.__webglFramebuffer,A,x,i.COLOR_ATTACHMENT0,Q,0);w(x)?T(Q):x.mipmaps.length>0&&i.texParameteri(Q,i.TEXTURE_MAX_LEVEL,x.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&Bt(A)}function B(A){const x=A.textures;for(let X=0,ae=x.length;X<ae;X++){const ne=x[X];if(w(ne)&&ne.mipmapsAutoUpdate===!0){const he=R(A),me=n.get(ne).__webglTexture;t.bindTexture(he,me),T(he),t.unbindTexture()}}}const jt=[];function ut(A){if(A.samples>0){if(ve(A)===!1){const x=A.textures,X=A.width,ae=A.height;let ne=i.COLOR_BUFFER_BIT;const he=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,me=n.get(A),Q=x.length>1;if(Q)for(let de=0;de<x.length;de++)t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,me.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let de=0;de<x.length;de++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(ne|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(ne|=i.STENCIL_BUFFER_BIT)),Q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,me.__webglColorRenderbuffer[de]);const L=n.get(x[de]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,L,0)}i.blitFramebuffer(0,0,X,ae,0,0,X,ae,ne,i.NEAREST),l===!0&&(jt.length=0,jt.push(i.COLOR_ATTACHMENT0+de),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&jt.push(he),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,jt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Q)for(let de=0;de<x.length;de++){t.bindFramebuffer(i.FRAMEBUFFER,me.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,me.__webglColorRenderbuffer[de]);const L=n.get(x[de]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,me.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,L,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,me.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){const x=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function mt(A){return Math.min(s.maxSamples,A.samples)}function ve(A){const x=n.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Ut(A){const x=a.render.frame;h.get(A)!==x&&(h.set(A,x),A.update())}function Ue(A,x){const X=A.colorSpace,ae=A.format,ne=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||X!==_n&&X!==Ni&&(je.getTransfer(X)===lt?(ae!==wn||ne!==gn)&&Le("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ze("WebGLTextures: Unsupported texture color space:",X)),x}function Fe(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=Z,this.resetTextureUnits=N,this.getTextureUnits=H,this.setTextureUnits=se,this.setTexture2D=K,this.setTexture2DArray=re,this.setTexture3D=oe,this.setTextureCube=ie,this.rebindTextures=Lt,this.setupRenderTarget=At,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=ut,this.setupDepthRenderbuffer=Bt,this.setupFrameBufferTexture=it,this.useMultisampledRTT=ve,this.dispose=C}function SM(i,e){function t(n,s=Ni){let r;const a=je.getTransfer(s);if(n===gn)return i.UNSIGNED_BYTE;if(n===Ul)return i.UNSIGNED_SHORT_4_4_4_4;if(n===zl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Au)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ru)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Eu)return i.BYTE;if(n===wu)return i.SHORT;if(n===gr)return i.UNSIGNED_SHORT;if(n===Nl)return i.INT;if(n===ei)return i.UNSIGNED_INT;if(n===vn)return i.FLOAT;if(n===ti)return i.HALF_FLOAT;if(n===Cu)return i.ALPHA;if(n===Lu)return i.RGB;if(n===wn)return i.RGBA;if(n===Fi)return i.DEPTH_COMPONENT;if(n===Ui)return i.DEPTH_STENCIL;if(n===Ua)return i.RED;if(n===kl)return i.RED_INTEGER;if(n===es)return i.RG;if(n===Fl)return i.RG_INTEGER;if(n===Ol)return i.RGBA_INTEGER;if(n===la||n===ca||n===ha||n===ua)if(a===lt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===la)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===la)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ua)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Bo||n===Ho||n===Vo||n===Go)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Bo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ho)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Vo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Go)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wo||n===$o||n===Xo||n===qo||n===Zo||n===ga||n===Ko)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Wo||n===$o)return a===lt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Xo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===qo)return r.COMPRESSED_R11_EAC;if(n===Zo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ga)return r.COMPRESSED_RG11_EAC;if(n===Ko)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Yo||n===jo||n===Jo||n===Qo||n===el||n===tl||n===nl||n===il||n===sl||n===rl||n===al||n===ol||n===ll||n===cl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Yo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===jo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Jo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Qo)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===el)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===tl)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===nl)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===il)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===sl)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===rl)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===al)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ol)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ll)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===cl)return a===lt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===hl||n===ul||n===dl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===hl)return a===lt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ul)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===dl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===fl||n===pl||n===va||n===ml)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===fl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===pl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===va)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ml)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ls?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}const bM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,TM=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class EM{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const n=new Zu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new xi({vertexShader:bM,fragmentShader:TM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ct(new Ds(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class wM extends ns{constructor(e,t){super();const n=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null;const _=typeof XRWebGLBinding<"u",m=new EM,g={},M=t.getContextAttributes();let w=null,T=null;const R=[],b=[],v=new Ye;let E=null,F=null;const I=new mn;I.viewport=new pt;const O=new mn;O.viewport=new pt;const W=[I,O],j=new Am;let y=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(D){let K=R[D];return K===void 0&&(K=new so,R[D]=K),K.getTargetRaySpace()},this.getControllerGrip=function(D){let K=R[D];return K===void 0&&(K=new so,R[D]=K),K.getGripSpace()},this.getHand=function(D){let K=R[D];return K===void 0&&(K=new so,R[D]=K),K.getHandSpace()};function z(D){const K=b.indexOf(D.inputSource);if(K===-1)return;const re=R[K];re!==void 0&&(re.update(D.inputSource,D.frame,c||a),re.dispatchEvent({type:D.type,data:D.inputSource}))}function k(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",V);for(let D=0;D<R.length;D++){const K=b[D];K!==null&&(b[D]=null,R[D].disconnect(K))}y=null,C=null,m.reset();for(const D in g)delete g[D];if(e.setRenderTarget(w),f=null,d=null,u=null,s=null,T=null,Z.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(v.width,v.height,!1),F!==null){const D=F.camera;D.fov=F.fov,D.zoom=F.zoom,D.updateProjectionMatrix(),F=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(D){r=D,n.isPresenting===!0&&Le("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(D){o=D,n.isPresenting===!0&&Le("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(D){c=D},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(D){if(s=D,s!==null){if(w=e.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",k),s.addEventListener("inputsourceschange",V),M.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(v),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,oe=null,ie=null;M.depth&&(ie=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=M.stencil?Ui:Fi,oe=M.stencil?Ls:ei);const be={colorFormat:t.RGBA8,depthFormat:ie,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(be),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),T=new Jn(d.textureWidth,d.textureHeight,{format:wn,type:gn,depthTexture:new Is(d.textureWidth,d.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const re={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,re),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),T=new Jn(f.framebufferWidth,f.framebufferHeight,{format:wn,type:gn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Z.setContext(s),Z.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function V(D){for(let K=0;K<D.removed.length;K++){const re=D.removed[K],oe=b.indexOf(re);oe>=0&&(b[oe]=null,R[oe].disconnect(re))}for(let K=0;K<D.added.length;K++){const re=D.added[K];let oe=b.indexOf(re);if(oe===-1){for(let be=0;be<R.length;be++)if(be>=b.length){b.push(re),oe=be;break}else if(b[be]===null){b[be]=re,oe=be;break}if(oe===-1)break}const ie=R[oe];ie&&ie.connect(re)}}function P(D,K){K===null?D.matrixWorld.copy(D.matrix):D.matrixWorld.multiplyMatrices(K.matrixWorld,D.matrix),D.matrixWorldInverse.copy(D.matrixWorld).invert()}this.updateCamera=function(D){if(s===null)return;let K=D.near,re=D.far;m.texture!==null&&(m.depthNear>0&&(K=m.depthNear),m.depthFar>0&&(re=m.depthFar)),j.near=O.near=I.near=K,j.far=O.far=I.far=re,(y!==j.near||C!==j.far)&&(s.updateRenderState({depthNear:j.near,depthFar:j.far}),y=j.near,C=j.far),j.layers.mask=D.layers.mask|6,I.layers.mask=j.layers.mask&-5,O.layers.mask=j.layers.mask&-3;const oe=D.parent,ie=j.cameras;P(j,oe);for(let be=0;be<ie.length;be++)P(ie[be],oe);j.projectionMatrix.copy(I.projectionMatrix),j.projectionMatrixInverse.copy(I.projectionMatrixInverse),F===null&&D.isPerspectiveCamera&&(F={camera:D,fov:D.fov,zoom:D.zoom}),N(D,j,oe)};function N(D,K,re){re===null?D.matrix.copy(K.matrixWorld):(D.matrix.copy(re.matrixWorld),D.matrix.invert(),D.matrix.multiply(K.matrixWorld)),D.matrix.decompose(D.position,D.quaternion,D.scale),D.updateMatrixWorld(!0),D.projectionMatrix.copy(K.projectionMatrix),D.projectionMatrixInverse.copy(K.projectionMatrixInverse),D.isPerspectiveCamera&&(D.fov=Ps*2*Math.atan(1/D.projectionMatrix.elements[5]),D.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(D){l=D,d!==null&&(d.fixedFoveation=D),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=D)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(j)},this.getCameraTexture=function(D){return g[D]};let H=null;function se(D,K){if(h=K.getViewerPose(c||a),p=K,h!==null){const re=h.views;f!==null&&(e.setRenderTargetFramebuffer(T,f.framebuffer),e.setRenderTarget(T));let oe=!1;re.length!==j.cameras.length&&(j.cameras.length=0,oe=!0);for(let xe=0;xe<re.length;xe++){const ke=re[xe];let Xe=null;if(f!==null)Xe=f.getViewport(ke);else{const Ve=u.getViewSubImage(d,ke);Xe=Ve.viewport,xe===0&&(e.setRenderTargetTextures(T,Ve.colorTexture,Ve.depthStencilTexture),e.setRenderTarget(T))}let Pe=W[xe];Pe===void 0&&(Pe=new mn,Pe.layers.enable(xe),Pe.viewport=new pt,W[xe]=Pe),Pe.matrix.fromArray(ke.transform.matrix),Pe.matrix.decompose(Pe.position,Pe.quaternion,Pe.scale),Pe.projectionMatrix.fromArray(ke.projectionMatrix),Pe.projectionMatrixInverse.copy(Pe.projectionMatrix).invert(),Pe.viewport.set(Xe.x,Xe.y,Xe.width,Xe.height),xe===0&&(j.matrix.copy(Pe.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),oe===!0&&j.cameras.push(Pe)}const ie=s.enabledFeatures;if(ie&&ie.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();const xe=u.getDepthInformation(re[0]);xe&&xe.isValid&&xe.texture&&m.init(xe,s.renderState)}if(ie&&ie.includes("camera-access")&&_){e.state.unbindTexture(),u=n.getBinding();for(let xe=0;xe<re.length;xe++){const ke=re[xe].camera;if(ke){let Xe=g[ke];Xe||(Xe=new Zu,g[ke]=Xe);const Pe=u.getCameraImage(ke);Xe.sourceTexture=Pe}}}}for(let re=0;re<R.length;re++){const oe=b[re],ie=R[re];oe!==null&&ie!==void 0&&ie.update(oe,K,c||a)}H&&H(D,K),K.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:K}),p=null}const Z=new nd;Z.setAnimationLoop(se),this.setAnimationLoop=function(D){H=D},this.dispose=function(){}}}const AM=new $e,dd=new Be;dd.set(-1,0,0,0,1,0,0,0,1);function RM(i,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,Ku(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,M,w,T){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,T)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),_(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,M,w):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===dn&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===dn&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const M=e.get(g),w=M.envMap,T=M.envMapRotation;w&&(m.envMap.value=w,m.envMapRotation.value.setFromMatrix4(AM.makeRotationFromEuler(T)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(dd),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,M,w){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*M,m.scale.value=w*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,M){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===dn&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function _(m,g){const M=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function CM(i,e,t,n){let s={},r={};function a(M,w){const T=w.program;n.uniformBlockBinding(M,T,s[M.id])}function o(M,w){let T=s[M.id];T===void 0&&(p(M),T=l(M),s[M.id]=T,M.addEventListener("dispose",m));const R=w.program;n.updateUBOMapping(M,R);const b=e.render.frame;r[M.id]!==b&&(c(M),r[M.id]=b)}function l(M){const w=i.createBuffer(),T=M.__size,R=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,T,R),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function c(M){const w=s[M.id],T=M.uniforms,R=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let b=0,v=T.length;b<v;b++){const E=T[b];if(Array.isArray(E))for(let F=0,I=E.length;F<I;F++)h(E[F],b,F,R);else h(E,b,0,R)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,w,T,R){if(d(M,w,T,R)===!0){const b=M.__offset,v=M.value;if(Array.isArray(v)){let E=0;for(let F=0;F<v.length;F++){const I=v[F],O=_(I,!0);u(I,M.__data,E),E+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else u(v,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,M.__data)}}function u(M,w,T){typeof M=="number"||typeof M=="boolean"?w[T]=M:M.isMatrix3?(w[T]=M.elements[0],w[T+1]=M.elements[1],w[T+2]=M.elements[2],w[T+3]=0,w[T+4]=M.elements[3],w[T+5]=M.elements[4],w[T+6]=M.elements[5],w[T+7]=0,w[T+8]=M.elements[6],w[T+9]=M.elements[7],w[T+10]=M.elements[8],w[T+11]=0):ArrayBuffer.isView(M)?w.set(M.subarray(0,w.length-T),T):M.toArray(w,T)}function d(M,w,T,R){const b=M.value,v=w+"_"+T;if(Array.isArray(b)){R[v]===void 0&&(R[v]=[]);const E=R[v];let F=!1;for(let I=0;I<b.length;I++)f(b[I],E,I)===!0&&(F=!0);return F}return f(b,R,v)}function f(M,w,T){if(w[T]===void 0)return typeof M=="number"||typeof M=="boolean"?w[T]=M:ArrayBuffer.isView(M)?w[T]=M.slice():w[T]=M.clone(),!0;{const R=w[T];if(typeof M=="number"||typeof M=="boolean"){if(R!==M)return w[T]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(R.equals(M)===!1)return R.copy(M),!0}}return!1}function p(M){const w=M.uniforms;let T=0;const R=16;for(let v=0,E=w.length;v<E;v++){const F=Array.isArray(w[v])?w[v]:[w[v]];for(let I=0,O=F.length;I<O;I++){const W=F[I],j=Array.isArray(W.value)?W.value:[W.value],y=Array.isArray(w[v])||Array.isArray(W.value);let C=T;for(let k=0,V=j.length;k<V;k++){const P=j[k],N=_(P,y),H=T%R,se=H%N.boundary,Z=H+se;T+=se,Z!==0&&R-Z<N.storage&&(T+=R-Z),k===0&&(C=T),T+=N.storage}const z=W.type==="int"?Int32Array:W.type==="uint"?Uint32Array:Float32Array;W.__data=new z((T-C)/Float32Array.BYTES_PER_ELEMENT),W.__offset=C}}const b=T%R;return b>0&&(T+=R-b),M.__size=T,M.__cache={},this}function _(M,w){const T={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(T.boundary=4,T.storage=4):M.isVector2?(T.boundary=8,T.storage=8):M.isVector3||M.isColor?(T.boundary=16,T.storage=12):M.isVector4?(T.boundary=16,T.storage=16):M.isMatrix3?(T.boundary=16,T.storage=48):M.isMatrix4?(T.boundary=16,T.storage=64):M.isTexture?Le("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(T.boundary=16,T.storage=M.byteLength):Le("WebGLRenderer: Unsupported uniform value type.",M),w===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function m(M){const w=M.target;w.removeEventListener("dispose",m),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function g(){for(const M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:g}}const LM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let $n=null;function PM(){return $n===null&&($n=new Fa(LM,16,16,es,ti),$n.name="DFG_LUT",$n.minFilter=Wt,$n.magFilter=Wt,$n.wrapS=Yn,$n.wrapT=Yn,$n.generateMipmaps=!1,$n.needsUpdate=!0),$n}class IM{constructor(e={}){const{canvas:t=ip(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=gn}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;const _=f,m=new Set([Ol,Fl,kl]),g=new Set([gn,ei,gr,Ls,Ul,zl]),M=new Uint32Array(4),w=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[]};let R=null,b=null;const v=[],E=[];let F=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const I=this;let O=!1,W=null,j=null,y=null,C=null;this._outputColorSpace=qt;let z=0,k=0,V=null,P=-1,N=null;const H=new pt,se=new pt;let Z=null;const D=new Ie(0);let K=0,re=t.width,oe=t.height,ie=1,be=null,Ae=null;const xe=new pt(0,0,re,oe),ke=new pt(0,0,re,oe);let Xe=!1;const Pe=new yr,Ve=new Xl;let tt=!1,ht=!1;const it=new $e,Yt=new G,St=new pt,Bt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Lt=!1;function At(){return V===null?ie:1}let B=n;function jt(S,U){return t.getContext(S,U)}let ut,mt,ve,Ut,Ue,Fe,A,x,X,ae,ne,he,me,Q,ee,de,L,te,J,fe,ce,ue,Ce;try{const S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Il}`),t.addEventListener("webglcontextlost",De,!1),t.addEventListener("webglcontextrestored",Ge,!1),t.addEventListener("webglcontextcreationerror",_e,!1),B===null){const U="webgl2";if(B=jt(U,S),B===null)throw jt(U)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}qe()}catch(S){throw t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),ze("WebGLRenderer: "+S.message),S}function qe(){ut=new Uv(B),ut.init(),ce=new SM(B,ut),mt=new Tv(B,ut,e,ce),ve=new xM(B,ut),mt.reversedDepthBuffer&&d&&ve.buffers.depth.setReversed(!0),j=B.createFramebuffer(),y=B.createFramebuffer(),C=B.createFramebuffer(),Ut=new Fv(B),Ue=new aM,Fe=new yM(B,ut,ve,Ue,mt,ce,Ut),A=new Nv(I),x=new Bm(B),ue=new Sv(B,x),X=new zv(B,x,Ut,ue),ae=new Bv(B,X,x,ue,Ut),te=new Ov(B,mt,Fe),ee=new Ev(Ue),ne=new rM(I,A,ut,mt,ue,ee),he=new RM(I,Ue),me=new lM,Q=new pM(ut),L=new yv(I,A,ve,ae,p,l),de=new MM(I,ae,mt),Ce=new CM(B,Ut,mt,ve),J=new bv(B,ut,Ut),fe=new kv(B,ut,Ut),Ut.programs=ne.programs,I.capabilities=mt,I.extensions=ut,I.properties=Ue,I.renderLists=me,I.shadowMap=de,I.state=ve,I.info=Ut}_!==gn&&(F=new Vv(_,t.width,t.height,o,s,r));const le=new wM(I,B);this.xr=le,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const S=ut.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=ut.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(S){S!==void 0&&(ie=S,this.setSize(re,oe,!1))},this.getSize=function(S){return S.set(re,oe)},this.setSize=function(S,U,Y=!0){if(le.isPresenting){Le("WebGLRenderer: Can't change size while VR device is presenting.");return}re=S,oe=U,t.width=Math.floor(S*ie),t.height=Math.floor(U*ie),Y===!0&&(t.style.width=S+"px",t.style.height=U+"px"),F!==null&&F.setSize(t.width,t.height),this.setViewport(0,0,S,U)},this.getDrawingBufferSize=function(S){return S.set(re*ie,oe*ie).floor()},this.setDrawingBufferSize=function(S,U,Y){re=S,oe=U,ie=Y,t.width=Math.floor(S*Y),t.height=Math.floor(U*Y),this.setViewport(0,0,S,U)},this.setEffects=function(S){if(_===gn){ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let U=0;U<S.length;U++)if(S[U].isOutputPass===!0){Le("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(H)},this.getViewport=function(S){return S.copy(xe)},this.setViewport=function(S,U,Y,$){S.isVector4?xe.set(S.x,S.y,S.z,S.w):xe.set(S,U,Y,$),ve.viewport(H.copy(xe).multiplyScalar(At()).round())},this.getScissor=function(S){return S.copy(ke)},this.setScissor=function(S,U,Y,$){S.isVector4?ke.set(S.x,S.y,S.z,S.w):ke.set(S,U,Y,$),ve.scissor(se.copy(ke).multiplyScalar(At()).round())},this.getScissorTest=function(){return Xe},this.setScissorTest=function(S){ve.setScissorTest(Xe=S)},this.setOpaqueSort=function(S){be=S},this.setTransparentSort=function(S){Ae=S},this.getClearColor=function(S){return S.copy(L.getClearColor())},this.setClearColor=function(){L.setClearColor(...arguments)},this.getClearAlpha=function(){return L.getClearAlpha()},this.setClearAlpha=function(){L.setClearAlpha(...arguments)},this.clear=function(S=!0,U=!0,Y=!0){let $=0;if(S){let q=!1;if(V!==null){const ge=V.texture.format;q=m.has(ge)}if(q){const ge=V.texture.type,Te=g.has(ge),pe=L.getClearColor(),ye=L.getClearAlpha(),Re=pe.r,Oe=pe.g,Qe=pe.b;Te?(M[0]=Re,M[1]=Oe,M[2]=Qe,M[3]=ye,B.clearBufferuiv(B.COLOR,0,M)):(w[0]=Re,w[1]=Oe,w[2]=Qe,w[3]=ye,B.clearBufferiv(B.COLOR,0,w))}else $|=B.COLOR_BUFFER_BIT}U&&($|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&($|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&B.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),W=S},this.dispose=function(){t.removeEventListener("webglcontextlost",De,!1),t.removeEventListener("webglcontextrestored",Ge,!1),t.removeEventListener("webglcontextcreationerror",_e,!1),L.dispose(),me.dispose(),Q.dispose(),Fe.dispose(),Ue.dispose(),A.dispose(),ae.dispose(),X.dispose(),ue.dispose(),Ce.dispose(),ne.dispose(),le.dispose(),le.removeEventListener("sessionstart",ac),le.removeEventListener("sessionend",oc),Hi.stop()};function De(S){S.preventDefault(),xa("WebGLRenderer: Context Lost."),O=!0}function Ge(){xa("WebGLRenderer: Context Restored."),O=!1;const S=Ut.autoReset,U=de.enabled,Y=de.autoUpdate,$=de.needsUpdate,q=de.type;qe(),Ut.autoReset=S,de.enabled=U,de.autoUpdate=Y,de.needsUpdate=$,de.type=q}function _e(S){ze("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function ot(S){const U=S.target;U.removeEventListener("dispose",ot),Ht(U)}function Ht(S){bi(S),Ue.remove(S)}function bi(S){const U=Ue.get(S).programs;U!==void 0&&(U.forEach(function(Y){ne.releaseProgram(Y)}),S.isShaderMaterial&&ne.releaseShaderCache(S))}this.renderBufferDirect=function(S,U,Y,$,q,ge){U===null&&(U=Bt);const Te=q.isMesh&&q.matrixWorld.determinantAffine()<0,pe=Bd(S,U,Y,$,q);ve.setMaterial($,Te);let ye=Y.index,Re=1;if($.wireframe===!0){if(ye=X.getWireframeAttribute(Y),ye===void 0)return;Re=2}const Oe=Y.drawRange,Qe=Y.attributes.position;let Ee=Oe.start*Re,et=(Oe.start+Oe.count)*Re;ge!==null&&(Ee=Math.max(Ee,ge.start*Re),et=Math.min(et,(ge.start+ge.count)*Re)),ye!==null?(Ee=Math.max(Ee,0),et=Math.min(et,ye.count)):Qe!=null&&(Ee=Math.max(Ee,0),et=Math.min(et,Qe.count));const Pt=et-Ee;if(Pt<0||Pt===1/0)return;ue.setup(q,$,pe,Y,ye);let gt,ft=J;if(ye!==null&&(gt=x.get(ye),ft=fe,ft.setIndex(gt)),q.isMesh)$.wireframe===!0?(ve.setLineWidth($.wireframeLinewidth*At()),ft.setMode(B.LINES)):ft.setMode(B.TRIANGLES);else if(q.isLine){let Jt=$.linewidth;Jt===void 0&&(Jt=1),ve.setLineWidth(Jt*At()),q.isLineSegments?ft.setMode(B.LINES):q.isLineLoop?ft.setMode(B.LINE_LOOP):ft.setMode(B.LINE_STRIP)}else q.isPoints?ft.setMode(B.POINTS):q.isSprite&&ft.setMode(B.TRIANGLES);if(q.isBatchedMesh)if(ut.get("WEBGL_multi_draw"))ft.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{const Jt=q._multiDrawStarts,we=q._multiDrawCounts,sn=q._multiDrawCount,at=ye?x.get(ye).bytesPerElement:1,Vi=Ue.get($).currentProgram.getUniforms();for(let Qt=0;Qt<sn;Qt++)Vi.setValue(B,"_gl_DrawID",Qt),ft.render(Jt[Qt]/at,we[Qt])}else if(q.isInstancedMesh)ft.renderInstances(Ee,Pt,q.count);else if(Y.isInstancedBufferGeometry){const Jt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,we=Math.min(Y.instanceCount,Jt);ft.renderInstances(Ee,Pt,we)}else ft.render(Ee,Pt)};function rc(S,U,Y,$){W!==null&&S.isNodeMaterial&&W.setObject($,S),tt===!0&&ee.setState(S,Y,!1),S.transparent===!0&&S.side===Nn&&S.forceSinglePass===!1?(S.side=dn,S.needsUpdate=!0,Gs(S,U,$),S.side=ki,S.needsUpdate=!0,Gs(S,U,$),S.side=Nn):Gs(S,U,$)}this.compile=function(S,U,Y=null){Y===null&&(Y=S),W!==null&&W.renderStart(S,U,Y),b=Q.get(Y),b.init(U),E.push(b),Y.traverseVisible(function(q){q.isLight&&q.layers.test(U.layers)&&(b.pushLight(q),q.castShadow&&b.pushShadow(q))}),S!==Y&&S.traverseVisible(function(q){q.isLight&&q.layers.test(U.layers)&&(b.pushLight(q),q.castShadow&&b.pushShadow(q))}),b.setupLights(),W!==null&&W.updateLights(b.state.lightsArray),ht=this.localClippingEnabled,tt=ee.init(this.clippingPlanes,ht),tt===!0&&ee.setGlobalState(this.clippingPlanes,U),W!==null&&de.render(b.state.shadowsArray,Y,U);const $=new Set;return S.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;const ge=q.material;if(ge)if(Array.isArray(ge))for(let Te=0;Te<ge.length;Te++){const pe=ge[Te];rc(pe,Y,U,q),$.add(pe)}else rc(ge,Y,U,q),$.add(ge)}),b=E.pop(),W!==null&&W.renderEnd(),$},this.compileAsync=function(S,U,Y=null){const $=this.compile(S,U,Y);return new Promise(q=>{function ge(){if($.forEach(function(Te){const ye=Ue.get(Te).currentProgram;(ye===void 0||ye.isReady())&&$.delete(Te)}),$.size===0){q(S);return}setTimeout(ge,10)}ut.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let Ga=null;function Fd(S){Ga&&Ga(S)}function ac(){Hi.stop()}function oc(){Hi.start()}const Hi=new nd;Hi.setAnimationLoop(Fd),typeof self<"u"&&Hi.setContext(self),this.setAnimationLoop=function(S){Ga=S,le.setAnimationLoop(S),S===null?Hi.stop():Hi.start()},le.addEventListener("sessionstart",ac),le.addEventListener("sessionend",oc),this.render=function(S,U){if(U!==void 0&&U.isCamera!==!0){ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;W!==null&&W.renderStart(S,U);const Y=le.enabled===!0&&le.isPresenting===!0,$=F!==null&&(V===null||Y)&&F.begin(I,V);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),le.enabled===!0&&le.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(le.cameraAutoUpdate===!0&&le.updateCamera(U),U=le.getCamera()),S.isScene===!0&&S.onBeforeRender(I,S,U,V),b=Q.get(S,E.length),b.init(U),b.state.textureUnits=Fe.getTextureUnits(),E.push(b),it.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),U.isArrayCamera?Ve.setFromArrayCamera(U):Pe.setFromProjectionMatrix(it,zn,U.reversedDepth),ht=this.localClippingEnabled,tt=ee.init(this.clippingPlanes,ht),R=me.get(S,v.length),R.init(),v.push(R),this.info.render.frame++,le.enabled===!0&&le.isPresenting===!0){const Te=I.xr.getDepthSensingMesh();Te!==null&&Wa(Te,U,-1/0,I.sortObjects)}Wa(S,U,0,I.sortObjects),R.finish(),W!==null&&W.updateLights(b.state.lightsArray),I.sortObjects===!0&&R.sort(be,Ae),Lt=le.enabled===!1||le.isPresenting===!1||le.hasDepthSensing()===!1,Lt&&L.addToRenderList(R,S),this.info.autoReset===!0&&this.info.reset(),tt===!0&&ee.beginShadows();const q=b.state.shadowsArray;if(de.render(q,S,U),tt===!0&&ee.endShadows(),($&&F.hasRenderPass())===!1){const Te=R.opaque,pe=R.transmissive;if(b.setupLights(),U.isArrayCamera){const ye=U.cameras;if(pe.length>0)for(let Re=0,Oe=ye.length;Re<Oe;Re++){const Qe=ye[Re];cc(Te,pe,S,Qe)}Lt&&L.render(S);for(let Re=0,Oe=ye.length;Re<Oe;Re++){const Qe=ye[Re];lc(R,S,Qe,Qe.viewport)}}else pe.length>0&&cc(Te,pe,S,U),Lt&&L.render(S),lc(R,S,U)}V!==null&&k===0&&(Fe.updateMultisampleRenderTarget(V),Fe.updateRenderTargetMipmap(V)),$&&F.end(I),S.isScene===!0&&S.onAfterRender(I,S,U),ue.resetDefaultState(),P=-1,N=null,E.pop(),E.length>0?(b=E[E.length-1],Fe.setTextureUnits(b.state.textureUnits),tt===!0&&ee.setGlobalState(I.clippingPlanes,b.state.camera)):b=null,v.pop(),v.length>0?R=v[v.length-1]:R=null,W!==null&&W.renderEnd()};function Wa(S,U,Y,$){if(S.visible===!1)return;if(S.layers.test(U.layers)){if(S.isGroup)Y=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(U);else if(S.isLight)b.pushLight(S),S.castShadow&&b.pushShadow(S);else if(S.isSprite){const Te=U.isArrayCamera?Ve:Pe;if(!S.frustumCulled||S.intersectsFrustum(Te)){$&&St.setFromMatrixPosition(S.matrixWorld).applyMatrix4(it);const pe=ae.update(S),ye=S.material;ye.visible&&R.push(S,pe,ye,Y,St.z,null,U)}}else if(S.isMesh||S.isLine||S.isPoints){const Te=U.isArrayCamera?Ve:Pe;if(!S.frustumCulled||S.intersectsFrustum(Te)){const pe=ae.update(S),ye=S.material;if($&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),St.copy(S.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),St.copy(pe.boundingSphere.center)),St.applyMatrix4(S.matrixWorld).applyMatrix4(it)),Array.isArray(ye)){const Re=pe.groups;for(let Oe=0,Qe=Re.length;Oe<Qe;Oe++){const Ee=Re[Oe],et=ye[Ee.materialIndex];et&&et.visible&&R.push(S,pe,et,Y,St.z,Ee,U)}}else ye.visible&&R.push(S,pe,ye,Y,St.z,null,U)}}}const ge=S.children;for(let Te=0,pe=ge.length;Te<pe;Te++)Wa(ge[Te],U,Y,$)}function lc(S,U,Y,$){const{opaque:q,transmissive:ge,transparent:Te}=S;b.setupLightsView(Y),tt===!0&&ee.setGlobalState(I.clippingPlanes,Y),$&&ve.viewport(H.copy($)),q.length>0&&wr(q,U,Y),ge.length>0&&wr(ge,U,Y),Te.length>0&&wr(Te,U,Y),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function cc(S,U,Y,$){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[$.id]===void 0){const Ee=ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[$.id]=new Jn(1,1,{generateMipmaps:!0,type:Ee?ti:gn,minFilter:jn,samples:Math.max(4,mt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:je.workingColorSpace})}const ge=b.state.transmissionRenderTarget[$.id],Te=$.viewport||H;ge.setSize(Te.z*I.transmissionResolutionScale,Te.w*I.transmissionResolutionScale);const pe=I.getRenderTarget(),ye=I.getActiveCubeFace(),Re=I.getActiveMipmapLevel();I.setRenderTarget(ge),I.getClearColor(D),K=I.getClearAlpha(),K<1&&I.setClearColor(16777215,.5),I.clear(),Lt&&L.render(Y);const Oe=I.toneMapping;I.toneMapping=vi;const Qe=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),b.setupLightsView($),tt===!0&&ee.setGlobalState(I.clippingPlanes,$),wr(S,Y,$),Fe.updateMultisampleRenderTarget(ge),Fe.updateRenderTargetMipmap(ge),ut.has("WEBGL_multisampled_render_to_texture")===!1){let Ee=!1;for(let et=0,Pt=U.length;et<Pt;et++){const gt=U[et],{object:ft,geometry:Jt,material:we,group:sn}=gt;if(we.side===Nn&&ft.layers.test($.layers)){const at=we.side;we.side=dn,we.needsUpdate=!0,hc(ft,Y,$,Jt,we,sn),we.side=at,we.needsUpdate=!0,Ee=!0}}Ee===!0&&(Fe.updateMultisampleRenderTarget(ge),Fe.updateRenderTargetMipmap(ge))}I.setRenderTarget(pe,ye,Re),I.setClearColor(D,K),Qe!==void 0&&($.viewport=Qe),I.toneMapping=Oe}function wr(S,U,Y){const $=U.isScene===!0?U.overrideMaterial:null;for(let q=0,ge=S.length;q<ge;q++){const Te=S[q],{object:pe,geometry:ye,group:Re}=Te;let Oe=Te.material;Oe.allowOverride===!0&&$!==null&&(Oe=$),pe.layers.test(Y.layers)&&hc(pe,U,Y,ye,Oe,Re)}}function hc(S,U,Y,$,q,ge){W!==null&&q.isNodeMaterial&&W.setObject(S,q),S.onBeforeRender(I,U,Y,$,q,ge),S.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),q.onBeforeRender(I,U,Y,$,S,ge),q.transparent===!0&&q.side===Nn&&q.forceSinglePass===!1?(q.side=dn,q.needsUpdate=!0,I.renderBufferDirect(Y,U,$,q,S,ge),q.side=ki,q.needsUpdate=!0,I.renderBufferDirect(Y,U,$,q,S,ge),q.side=Nn):I.renderBufferDirect(Y,U,$,q,S,ge),S.onAfterRender(I,U,Y,$,q,ge)}function uc(S){let U=0;for(const Y of S)Y.texture!==null&&U++;return U}function Gs(S,U,Y){U.isScene!==!0&&(U=Bt);const $=Ue.get(S),q=b.state.lights,ge=b.state.shadowsArray,Te=q.state.version,pe=ne.getParameters(S,q.state,ge,U,Y,b.state.lightProbeGridArray),ye=ne.getProgramCacheKey(pe);let Re=$.programs;$.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?U.environment:null,$.fog=U.fog;const Oe=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;$.envMap=A.get(S.envMap||$.environment,Oe),$.envMapRotation=$.environment!==null&&S.envMap===null?U.environmentRotation:S.envMapRotation,Re===void 0&&(S.addEventListener("dispose",ot),Re=new Map,$.programs=Re,$.programVariants=new Map);let Qe=Re.get(ye);if(Qe!==void 0){if($.currentProgram===Qe&&$.lightsStateVersion===Te)return fc(S,pe),Qe}else pe.uniforms=ne.getUniforms(S),W!==null&&S.isNodeMaterial&&W.build(S,Y,pe),S.onBeforeCompile(pe,I),Qe=ne.acquireProgram(pe,ye),Re.set(ye,Qe),$.uniforms=pe.uniforms;const Ee=$.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ee.clippingPlanes=ee.uniform),fc(S,pe),$.needsLights=Vd(S),$.lightsStateVersion=Te,$.needsLights&&(Ee.ambientLightColor.value=q.state.ambient,Ee.lightProbe.value=q.state.probe,Ee.sunLights.value=q.state.sun,Ee.sunLightShadows.value=q.state.sunShadow,Ee.directionalLights.value=q.state.directional,Ee.directionalLightShadows.value=q.state.directionalShadow,Ee.spotLights.value=q.state.spot,Ee.spotLightShadows.value=q.state.spotShadow,Ee.rectAreaLights.value=q.state.rectArea,Ee.ltc_1.value=q.state.rectAreaLTC1,Ee.ltc_2.value=q.state.rectAreaLTC2,Ee.pointLights.value=q.state.point,Ee.pointLightShadows.value=q.state.pointShadow,Ee.hemisphereLights.value=q.state.hemi,Ee.sunShadowMatrix.value=q.state.sunShadowMatrix,Ee.sunShadowCascade.value=q.state.sunShadowCascade,Ee.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ee.spotLightMatrix.value=q.state.spotLightMatrix,Ee.spotLightMap.value=q.state.spotLightMap,Ee.pointShadowMatrix.value=q.state.pointShadowMatrix),$.numLightProbeGrids=uc(b.state.lightProbeGridArray),$.currentProgram=Qe,$.uniformsList=null,Qe}function Od(S,U,Y,$,q){const ge=Ue.get(S),Te=ge.currentProgram.id+","+$+","+q;let pe=ge.programVariants.get(Te);return pe===void 0?(pe=Gs(S,U,Y),ge.programVariants.set(Te,pe)):(ge.currentProgram=pe,ge.uniformsList=null,ge.outputColorSpace=$,ge.toneMapping=q),pe}function dc(S){if(S.uniformsList===null){const U=S.currentProgram.getUniforms();S.uniformsList=da.seqWithValue(U.seq,S.uniforms)}return S.uniformsList}function fc(S,U){const Y=Ue.get(S);Y.outputColorSpace=U.outputColorSpace,Y.batching=U.batching,Y.batchingColor=U.batchingColor,Y.instancing=U.instancing,Y.instancingColor=U.instancingColor,Y.instancingMorph=U.instancingMorph,Y.skinning=U.skinning,Y.morphTargets=U.morphTargets,Y.morphNormals=U.morphNormals,Y.morphColors=U.morphColors,Y.morphTargetsCount=U.morphTargetsCount,Y.numClippingPlanes=U.numClippingPlanes,Y.numIntersection=U.numClipIntersection,Y.vertexAlphas=U.vertexAlphas,Y.vertexTangents=U.vertexTangents,Y.toneMapping=U.toneMapping}function Bd(S,U,Y,$,q){U.isScene!==!0&&(U=Bt),Fe.resetTextureUnits();const ge=U.fog,Te=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?U.environment:null,pe=V===null?I.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:je.workingColorSpace,ye=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,Re=A.get($.envMap||Te,ye),Oe=$.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Qe=!!Y.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Ee=!!Y.morphAttributes.position,et=!!Y.morphAttributes.normal,Pt=!!Y.morphAttributes.color;let gt=vi;$.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(gt=I.toneMapping);const ft=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Jt=ft!==void 0?ft.length:0,we=Ue.get($),sn=b.state.lights;if(tt===!0&&(ht===!0||S!==N)){const bt=S===N&&$.id===P;ee.setState($,S,bt)}let at=!1,Vi=!1;$.version===we.__version?we.needsLights&&we.lightsStateVersion!==sn.state.version||q.isBatchedMesh&&we.batching===!1||!q.isBatchedMesh&&we.batching===!0||q.isBatchedMesh&&we.batchingColor===!0&&q._colorsTexture===null||q.isBatchedMesh&&we.batchingColor===!1&&q._colorsTexture!==null||q.isInstancedMesh&&we.instancing===!1||!q.isInstancedMesh&&we.instancing===!0||q.isSkinnedMesh&&we.skinning===!1||!q.isSkinnedMesh&&we.skinning===!0||q.isInstancedMesh&&we.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&we.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&we.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&we.instancingMorph===!1&&q.morphTexture!==null||we.envMap!==Re||$.fog===!0&&we.fog!==ge||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==ee.numPlanes||we.numIntersection!==ee.numIntersection)||we.vertexAlphas!==Oe||we.vertexTangents!==Qe||we.morphTargets!==Ee||we.morphNormals!==et||we.morphColors!==Pt||we.morphTargetsCount!==Jt||we.numLightProbeGrids!==uc(b.state.lightProbeGridArray)?at=!0:(we.outputColorSpace!==pe||we.toneMapping!==gt)&&(Vi=!0):(at=!0,we.__version=$.version);let Qt=we.currentProgram;(at===!0||Vi===!0)&&(Qt=Vi===!0?Od($,U,q,pe,gt):Gs($,U,q),W&&$.isNodeMaterial&&W.onUpdateProgram($,Qt,we));let Ar=!1,Ti=!1,Gi=!1;const st=Qt.getUniforms(),Xt=we.uniforms;if(ve.useProgram(Qt.program)&&(Ar=!0,Ti=!0,Gi=!0),$.id!==P&&(P=$.id,Ti=!0),Ar||N!==S){ve.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),st.setValue(B,"projectionMatrix",S.projectionMatrix),st.setValue(B,"viewMatrix",S.matrixWorldInverse);const Vt=st.map.cameraPosition;Vt!==void 0&&Vt.setValue(B,Yt.setFromMatrixPosition(S.matrixWorld)),mt.logarithmicDepthBuffer&&st.setValue(B,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&st.setValue(B,"isOrthographic",S.isOrthographicCamera===!0),N!==S&&(N=S,Ti=!0,Gi=!0)}if(we.needsLights&&(sn.state.sunShadowMap.length>0&&st.setValue(B,"sunShadowMap",sn.state.sunShadowMap,Fe),sn.state.directionalShadowMap.length>0&&st.setValue(B,"directionalShadowMap",sn.state.directionalShadowMap,Fe),sn.state.spotShadowMap.length>0&&st.setValue(B,"spotShadowMap",sn.state.spotShadowMap,Fe),sn.state.pointShadowMap.length>0&&st.setValue(B,"pointShadowMap",sn.state.pointShadowMap,Fe)),q.isSkinnedMesh){st.setOptional(B,q,"bindMatrix"),st.setOptional(B,q,"bindMatrixInverse");const bt=q.skeleton;bt&&(bt.boneTexture===null&&bt.computeBoneTexture(),st.setValue(B,"boneTexture",bt.boneTexture,Fe))}q.isBatchedMesh&&(st.setOptional(B,q,"batchingTexture"),st.setValue(B,"batchingTexture",q._matricesTexture,Fe),st.setOptional(B,q,"batchingIdTexture"),st.setValue(B,"batchingIdTexture",q._indirectTexture,Fe),st.setOptional(B,q,"batchingColorTexture"),q._colorsTexture!==null&&st.setValue(B,"batchingColorTexture",q._colorsTexture,Fe));const Rn=Y.morphAttributes;if((Rn.position!==void 0||Rn.normal!==void 0||Rn.color!==void 0)&&te.update(q,Y,Qt),(Ti||we.receiveShadow!==q.receiveShadow)&&(we.receiveShadow=q.receiveShadow,st.setValue(B,"receiveShadow",q.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&U.environment!==null&&(Xt.envMapIntensity.value=U.environmentIntensity),Xt.dfgLUT!==void 0&&(Xt.dfgLUT.value=PM()),Ti){if(st.setValue(B,"toneMappingExposure",I.toneMappingExposure),we.needsLights&&Hd(Xt,Gi),ge&&$.fog===!0&&he.refreshFogUniforms(Xt,ge),he.refreshMaterialUniforms(Xt,$,ie,oe,b.state.transmissionRenderTarget[S.id]),we.needsLights&&we.numLightProbeGrids>0){const bt=T;let Vt=0;for(const ri of b.state.lightProbeGridArray)ri.texture!==null&&(bt.textures[Vt]=ri.texture,bt.min[Vt]=ri.boundingBox.min,bt.max[Vt]=ri.boundingBox.max,bt.resolution[Vt]=ri.resolution,Vt++);for(const ri in bt)bt[ri].length=Vt;Xt.probesSH.value=bt.textures,Xt.probesMin.value=bt.min,Xt.probesMax.value=bt.max,Xt.probesResolution.value=bt.resolution}da.upload(B,dc(we),Xt,Fe)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(da.upload(B,dc(we),Xt,Fe),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&st.setValue(B,"center",q.center),st.setValue(B,"modelViewMatrix",q.modelViewMatrix),st.setValue(B,"normalMatrix",q.normalMatrix),st.setValue(B,"modelMatrix",q.matrixWorld),$.uniformsGroups!==void 0){const bt=$.uniformsGroups;for(let Vt=0,ri=bt.length;Vt<ri;Vt++){const mc=bt[Vt];Ce.update(mc,Qt),Ce.bind(mc,Qt)}}return Qt}function Hd(S,U){S.ambientLightColor.needsUpdate=U,S.lightProbe.needsUpdate=U,S.sunLights.needsUpdate=U,S.sunLightShadows.needsUpdate=U,S.directionalLights.needsUpdate=U,S.directionalLightShadows.needsUpdate=U,S.pointLights.needsUpdate=U,S.pointLightShadows.needsUpdate=U,S.spotLights.needsUpdate=U,S.spotLightShadows.needsUpdate=U,S.rectAreaLights.needsUpdate=U,S.hemisphereLights.needsUpdate=U}function Vd(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(S,U,Y){const $=Ue.get(S);$.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Ue.get(S.texture).__webglTexture=U,Ue.get(S.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:Y,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,U){const Y=Ue.get(S);Y.__webglFramebuffer=U,Y.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(S,U=0,Y=0){V=S,z=U,k=Y;let $=null,q=!1,ge=!1;if(S){const pe=Ue.get(S);if(pe.__useDefaultFramebuffer!==void 0){ve.bindFramebuffer(B.FRAMEBUFFER,pe.__webglFramebuffer),H.copy(S.viewport),se.copy(S.scissor),Z=S.scissorTest,ve.viewport(H),ve.scissor(se),ve.setScissorTest(Z),P=-1;return}else if(pe.__webglFramebuffer===void 0)Fe.setupRenderTarget(S);else if(pe.__hasExternalTextures)Fe.rebindTextures(S,Ue.get(S.texture).__webglTexture,Ue.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const Oe=S.depthTexture;if(pe.__boundDepthTexture!==Oe){if(Oe!==null&&Ue.has(Oe)&&(S.width!==Oe.image.width||S.height!==Oe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Fe.setupDepthRenderbuffer(S)}}const ye=S.texture;(ye.isData3DTexture||ye.isDataArrayTexture||ye.isCompressedArrayTexture)&&(ge=!0);const Re=Ue.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Re[U])?$=Re[U][Y]:$=Re[U],q=!0):S.samples>0&&Fe.useMultisampledRTT(S)===!1?$=Ue.get(S).__webglMultisampledFramebuffer:Array.isArray(Re)?$=Re[Y]:$=Re,H.copy(S.viewport),se.copy(S.scissor),Z=S.scissorTest}else H.copy(xe).multiplyScalar(ie).floor(),se.copy(ke).multiplyScalar(ie).floor(),Z=Xe;if(Y!==0&&($=j),ve.bindFramebuffer(B.FRAMEBUFFER,$)&&ve.drawBuffers(S,$),ve.viewport(H),ve.scissor(se),ve.setScissorTest(Z),q){const pe=Ue.get(S.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+U,pe.__webglTexture,Y)}else if(ge){const pe=U;for(let ye=0;ye<S.textures.length;ye++){const Re=Ue.get(S.textures[ye]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+ye,Re.__webglTexture,Y,pe)}}else if(S!==null&&Y!==0){const pe=Ue.get(S.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,pe.__webglTexture,Y)}P=-1};function pc(S){const U=Ue.get(S);return(U.__readFormat!==S.format||U.__readType!==S.type)&&(U.__readFormat=S.format,U.__readType=S.type,U.__formatReadable=mt.textureFormatReadable(S.format),U.__typeReadable=mt.textureTypeReadable(S.type)),U}this.readRenderTargetPixels=function(S,U,Y,$,q,ge,Te,pe=0){if(!(S&&S.isWebGLRenderTarget)){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=Ue.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Te!==void 0&&(ye=ye[Te],Array.isArray(ye)&&(ye=ye[0])),ye){ve.bindFramebuffer(B.FRAMEBUFFER,ye);try{const Re=S.textures[pe],Oe=Re.format,Qe=Re.type;S.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+pe);const Ee=pc(Re);if(Ee.__formatReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ee.__typeReadable===!1){ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=S.width-$&&Y>=0&&Y<=S.height-q&&B.readPixels(U,Y,$,q,ce.convert(Oe),ce.convert(Qe),ge)}finally{const Re=V!==null?Ue.get(V).__webglFramebuffer:null;ve.bindFramebuffer(B.FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(S,U,Y,$,q,ge,Te,pe=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=Ue.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Te!==void 0&&(ye=ye[Te],Array.isArray(ye)&&(ye=ye[0])),ye)if(U>=0&&U<=S.width-$&&Y>=0&&Y<=S.height-q){ve.bindFramebuffer(B.FRAMEBUFFER,ye);const Re=S.textures[pe],Oe=Re.format,Qe=Re.type;S.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+pe);const Ee=pc(Re);if(Ee.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ee.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const et=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,et),B.bufferData(B.PIXEL_PACK_BUFFER,ge.byteLength,B.STREAM_READ),B.readPixels(U,Y,$,q,ce.convert(Oe),ce.convert(Qe),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);const Pt=V!==null?Ue.get(V).__webglFramebuffer:null;ve.bindFramebuffer(B.FRAMEBUFFER,Pt);const gt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await sp(B,gt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,et),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ge),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(et),B.deleteSync(gt),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,U=null,Y=0){const $=Math.pow(2,-Y),q=Math.floor(S.image.width*$),ge=Math.floor(S.image.height*$),Te=U!==null?U.x:0,pe=U!==null?U.y:0;Fe.setTexture2D(S,0),B.copyTexSubImage2D(B.TEXTURE_2D,Y,0,0,Te,pe,q,ge),ve.unbindTexture()},this.copyTextureToTexture=function(S,U,Y=null,$=null,q=0,ge=0){let Te,pe,ye,Re,Oe,Qe,Ee,et,Pt;const gt=S.isCompressedTexture?S.mipmaps[ge]:S.image;if(Y!==null)Te=Y.max.x-Y.min.x,pe=Y.max.y-Y.min.y,ye=Y.isBox3?Y.max.z-Y.min.z:1,Re=Y.min.x,Oe=Y.min.y,Qe=Y.isBox3?Y.min.z:0;else{const st=Math.pow(2,-q);Te=Math.floor(gt.width*st),pe=Math.floor(gt.height*st),S.isDataArrayTexture?ye=gt.depth:S.isData3DTexture?ye=Math.floor(gt.depth*st):ye=1,Re=0,Oe=0,Qe=0}$!==null?(Ee=$.x,et=$.y,Pt=$.z):(Ee=0,et=0,Pt=0);const ft=ce.convert(U.format),Jt=ce.convert(U.type);let we;U.isData3DTexture?(Fe.setTexture3D(U,0),we=B.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Fe.setTexture2DArray(U,0),we=B.TEXTURE_2D_ARRAY):(Fe.setTexture2D(U,0),we=B.TEXTURE_2D),ve.activeTexture(B.TEXTURE0),ve.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,U.flipY),ve.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),ve.pixelStorei(B.UNPACK_ALIGNMENT,U.unpackAlignment);const sn=ve.getParameter(B.UNPACK_ROW_LENGTH),at=ve.getParameter(B.UNPACK_IMAGE_HEIGHT),Vi=ve.getParameter(B.UNPACK_SKIP_PIXELS),Qt=ve.getParameter(B.UNPACK_SKIP_ROWS),Ar=ve.getParameter(B.UNPACK_SKIP_IMAGES);ve.pixelStorei(B.UNPACK_ROW_LENGTH,gt.width),ve.pixelStorei(B.UNPACK_IMAGE_HEIGHT,gt.height),ve.pixelStorei(B.UNPACK_SKIP_PIXELS,Re),ve.pixelStorei(B.UNPACK_SKIP_ROWS,Oe),ve.pixelStorei(B.UNPACK_SKIP_IMAGES,Qe);const Ti=S.isDataArrayTexture||S.isData3DTexture,Gi=U.isDataArrayTexture||U.isData3DTexture;if(S.isDepthTexture){const st=Ue.get(S),Xt=Ue.get(U),Rn=Ue.get(st.__renderTarget),bt=Ue.get(Xt.__renderTarget);ve.bindFramebuffer(B.READ_FRAMEBUFFER,Rn.__webglFramebuffer),ve.bindFramebuffer(B.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let Vt=0;Vt<ye;Vt++)Ti&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ue.get(S).__webglTexture,q,Qe+Vt),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ue.get(U).__webglTexture,ge,Pt+Vt)),B.blitFramebuffer(Re,Oe,Re+Te,Oe+pe,Ee,et,Ee+Te,et+pe,B.DEPTH_BUFFER_BIT,B.NEAREST);ve.bindFramebuffer(B.READ_FRAMEBUFFER,null),ve.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(q!==0||S.isRenderTargetTexture||Ue.has(S)){const st=Ue.get(S),Xt=Ue.get(U);ve.bindFramebuffer(B.READ_FRAMEBUFFER,y),ve.bindFramebuffer(B.DRAW_FRAMEBUFFER,C);for(let Rn=0;Rn<ye;Rn++)Ti?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,st.__webglTexture,q,Qe+Rn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,st.__webglTexture,q),Gi?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Xt.__webglTexture,ge,Pt+Rn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Xt.__webglTexture,ge),q!==0?B.blitFramebuffer(Re,Oe,Re+Te,Oe+pe,Ee,et,Ee+Te,et+pe,B.COLOR_BUFFER_BIT,B.NEAREST):Gi?B.copyTexSubImage3D(we,ge,Ee,et,Pt+Rn,Re,Oe,Te,pe):B.copyTexSubImage2D(we,ge,Ee,et,Re,Oe,Te,pe);ve.bindFramebuffer(B.READ_FRAMEBUFFER,null),ve.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Gi?S.isDataTexture||S.isData3DTexture?B.texSubImage3D(we,ge,Ee,et,Pt,Te,pe,ye,ft,Jt,gt.data):U.isCompressedArrayTexture?B.compressedTexSubImage3D(we,ge,Ee,et,Pt,Te,pe,ye,ft,gt.data):B.texSubImage3D(we,ge,Ee,et,Pt,Te,pe,ye,ft,Jt,gt):S.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,ge,Ee,et,Te,pe,ft,Jt,gt.data):S.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,ge,Ee,et,gt.width,gt.height,ft,gt.data):B.texSubImage2D(B.TEXTURE_2D,ge,Ee,et,Te,pe,ft,Jt,gt);ve.pixelStorei(B.UNPACK_ROW_LENGTH,sn),ve.pixelStorei(B.UNPACK_IMAGE_HEIGHT,at),ve.pixelStorei(B.UNPACK_SKIP_PIXELS,Vi),ve.pixelStorei(B.UNPACK_SKIP_ROWS,Qt),ve.pixelStorei(B.UNPACK_SKIP_IMAGES,Ar),ge===0&&U.generateMipmaps===!0&&U.mipmapsAutoUpdate===!0&&B.generateMipmap(we),ve.unbindTexture()},this.initRenderTarget=function(S){Ue.get(S).__webglFramebuffer===void 0&&Fe.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Fe.setTextureCube(S,0):S.isData3DTexture?Fe.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Fe.setTexture2DArray(S,0):Fe.setTexture2D(S,0),ve.unbindTexture()},this.resetState=function(){z=0,k=0,V=null,ve.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=je._getDrawingBufferColorSpace(e),t.unpackColorSpace=je._getUnpackColorSpace()}}const xn=i=>new Ie(i),DM={1:"#9cab78",2:"#86996c",3:"#5f7c58",4:"#a9a79f",5:"#97a580",6:"#c9bfa6",7:"#b6afa3",8:"#5e765a",9:"#a5ad8c"},di={deck:"#aaa8a0",yard:"#9d9b94",lane:"#8e8f8b",line:"#e6e3d8",yellow:"#cfb45a",wall:"#8d8b84"},fi=["#8a4a3e","#35617f","#41705b","#c6c3b9","#b58c45","#6f5368","#5b6670","#b0643d","#7d8f9a","#a9a08c"],NM={river:["#8b8f79",.04],sea:["#7b958f",.06],pond:["#6f8a7c",.2],khal:["#7d7f6c",.02]},xl={day:{sky:"#e3ebe8",ground:"#aeb3a4",sun:"#fff8ec",sunI:2.2,hemiI:2.05,dir:[-.55,1,.28],fog:"#cfdcd8",tint:[1,1,1],night:0},dawn:{sky:"#e4e6e2",ground:"#8d968e",sun:"#fdebd6",sunI:2.1,hemiI:1.75,dir:[-.9,.62,.1],fog:"#dcdfdc",tint:[.99,.992,.965],night:0},fogm:{sky:"#dfe5e3",ground:"#a4aca6",sun:"#f3f1ea",sunI:1,hemiI:2.35,dir:[-.5,1,.3],fog:"#d4dcda",tint:[.98,1,1],night:0},dusk:{sky:"#d8d8d8",ground:"#757a76",sun:"#f8dcc0",sunI:1.95,hemiI:1.5,dir:[-.95,.5,.35],fog:"#cbc9c6",tint:[.985,.965,.945],night:.1},night:{sky:"#5b7788",ground:"#223036",sun:"#a9c4d8",sunI:1.15,hemiI:1.2,dir:[.5,1,.35],fog:"#101d24",tint:[.62,.78,.9],night:1},storm:{sky:"#8fa3aa",ground:"#4a585c",sun:"#d7e0e2",sunI:1.9,hemiI:1.25,dir:[-.75,.7,-.35],fog:"#6f8389",tint:[.86,.95,.98],night:.25}},Kn={uTime:{value:0},uFocus:{value:new G},uFog:{value:new Ye(400,900)},uFogC:{value:xn("#cfdcd8")},uFogA:{value:1},uSL:{value:new pt(0,0,0,0)},uSLr:{value:6},uTint:{value:new G(1,1,1)}},fd=`uniform vec3 uFocus; uniform vec2 uFog; uniform vec3 uFogC; uniform float uFogA; uniform vec4 uSL; uniform float uSLr; uniform vec3 uTint; varying vec3 vW;
float fh(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
float fn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(fh(i),fh(i+vec2(1,0)),f.x),mix(fh(i+vec2(0,1)),fh(i+vec2(1,1)),f.x),f.y); }
vec3 grade(vec3 c){ c*=uTint; float d=distance(vW.xz,uSL.xy); float l=uSL.w*(1.-smoothstep(uSLr*.86,uSLr,d)); c=mix(c,c*3.2+vec3(.045,.06,.06),l); float wisp=(fn(vW.xz*.035)+fn(vW.xz*.09+4.)*.5-.75)*(uFog.y-uFog.x)*.75; float f=smoothstep(uFog.x,uFog.y,length(vW.xz-uFocus.xz)+wisp)*uFogA; return mix(c,uFogC,f); }`;function ar(i){return i.onBeforeCompile=e=>{Object.assign(e.uniforms,Kn),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;`).replace("#include <project_vertex>",`#include <project_vertex>
      vec4 w_=vec4(transformed,1.);
#ifdef USE_INSTANCING
 w_=instanceMatrix*w_;
#endif
 vW=(modelMatrix*w_).xyz;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
`+fd).replace("#include <opaque_fragment>",`#include <opaque_fragment>
 gl_FragColor.rgb=grade(gl_FragColor.rgb);`)},i}const Oi=ar(new ir({vertexColors:!0,side:Nn})),UM=[[.86,.51,46,.5],[.62,.78,27,.28],[.98,-.17,15,.14],[.3,.95,8.5,.08]],zM=UM.map(([i,e,t,n])=>`g(vec2(${i.toFixed(3)},${e.toFixed(3)}),${t.toFixed(2)},${n.toFixed(3)},p,o,n);`).join(`
`);function kM({sdf:i,tint:e,origin:t,size:n,amp:s,sun:r,sunC:a,hemi:o,foamC:l="#f4f7f2",clear:c=0}){return new xi({transparent:!0,uniforms:{...Kn,uS:{value:i},uT:{value:e},uO:{value:t},uSize:{value:n},uAmp:{value:s},uSun:{value:r},uSunC:{value:a},uHemi:{value:o},uFoam:{value:xn(l)},uRain:{value:0},uClear:{value:c}},vertexShader:`uniform float uTime,uAmp,uSize; uniform vec2 uO; uniform sampler2D uS; varying vec3 vW,vN; varying float vH;
    void g(vec2 d,float L,float a,vec2 p,inout vec3 o,inout vec3 n){ float k=6.28318/L,w=sqrt(9.81*k),f=k*dot(d,p)-w*uTime,A=uAmp*a; o+=vec3(d.x*A*.7*cos(f),A*sin(f),d.y*A*.7*cos(f)); n+=vec3(-d.x*k*A*cos(f),0.,-d.y*k*A*cos(f)); }
    void main(){ vec4 w=modelMatrix*vec4(position,1.); vec2 p=w.xz; vec3 o=vec3(0.),n=vec3(0.,1.,0.); ${zM}
      float s=texture2D(uS,(p-uO)/uSize).r; float m=smoothstep(0.,40.,s); w.xyz+=o*m; n=normalize(mix(vec3(0.,1.,0.),n,m)); vW=w.xyz; vN=n; vH=o.y*m; gl_Position=projectionMatrix*viewMatrix*w; }`,fragmentShader:`uniform sampler2D uS,uT; uniform vec2 uO; uniform float uSize,uTime,uAmp,uRain,uClear; uniform vec3 uSun,uSunC,uHemi,uFoam; varying vec3 vN; varying float vH; ${fd}
    float h(vec2 p){ return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
    float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
    float fb(vec2 p){ return vn(p)*.55+vn(p*2.1+7.)*.3+vn(p*4.3+3.)*.15; }
    void main(){ vec2 uv=(vW.xz-uO)/uSize; float s=texture2D(uS,uv).r; vec4 T=texture2D(uT,uv); vec3 base=T.rgb; vec2 fl=normalize(T.aa*0.+vec2(.8,.6));
      float deep=smoothstep(2.,46.,s); vec3 c=mix(base*1.18+.035,base*.86,deep);
      // calm surface: long soft facets, quantised so it sits with the low poly land
      float a=fb(vW.xz*.045+vec2(uTime*.02,0.)); c*=.955+.09*floor(a*5.)/5.;
      vec3 n=normalize(vN+vec3(vn(vW.xz*.35+uTime*.25)-.5,0.,vn(vW.xz*.35+9.-uTime*.2)-.5)*.10);
      float sea=smoothstep(.5,1.6,uAmp), hN=vH/max(uAmp,.001); n=normalize(mix(n,normalize(vec3(n.x*2.6,n.y,n.z*2.6)),sea)); c=mix(c,mix(c*.62,c*1.42+vec3(.02,.05,.05),smoothstep(-.75,.85,hN)),sea);
      float d=max(dot(n,normalize(uSun)),0.); c*=uHemi*.62+uSunC*d*mix(.40,.62,sea);
      // glints
      float gl=smoothstep(.80,.86,vn(vec2((vW.x-vW.z)*.16,(vW.x+vW.z)*1.05)+uTime*.12))*smoothstep(.55,.7,fb(vW.xz*.028+3.))*(1.-smoothstep(.5,1.2,uAmp)); c+=gl*.035*uSunC;
      // shoreline foam: two broken lines that breathe
      float wob=(fb(vW.xz*.22)-.5)*2.6+sin(uTime*.8+vW.x*.05)*.35; float f1=smoothstep(.38,.0,abs(s-.8+wob*.22))*smoothstep(.22,.5,vn(vW.xz*.16+11.)); float f2=smoothstep(.28,.0,abs(s-3.4+wob))*step(.46,vn(vW.xz*.30+5.)); float foam=max(f1*.42,f2*.24);
      // open water crests
      vec2 wd=vec2(dot(vW.xz,vec2(.86,.51)),dot(vW.xz,vec2(-.51,.86)));
      float cr=smoothstep(.50,.86,hN+(fb(vec2(wd.x*.34,wd.y*.13)+uTime*.1)-.5)*.75)*step(.40,vn(vec2(wd.x*1.1,wd.y*.32)))*sea;
      float streak=smoothstep(.78,.84,vn(vec2(wd.x*.13,wd.y*2.1)+uTime*.05))*smoothstep(.48,.66,fb(vW.xz*.04))*smoothstep(.9,2.2,uAmp)*.11;
      foam=max(foam,max(cr*.85,streak)); c=mix(c,uFoam*(uHemi*.55+.42),foam*.82);
      float al=1.-uClear*(1.-smoothstep(1.,26.,s))*.72; al=max(al,foam*.9); c=grade(c); gl_FragColor=vec4(c,al); 
      #include <colorspace_fragment>
    }`})}function FM(i,e){const t=e.r,n=Na(t),s=As(t).hour,r=t.min,a=s<6||s>=18,o=i.storm||t.job?.twists.includes("rain")||n==="monsoon"&&Math.floor(r/73)%3!==2,l=t.job?.twists.includes("fog")||n==="winter"&&s<10,c=i.storm?"storm":a?"night":l?"fogm":s===6?"dawn":s===17?"dusk":"day";i.mood!==xl[c]&&i.setMood(c),i.rain.visible=o,o&&!i.storm&&i.rain.position.set(e.p.x-r%1*4,7-r%1*18,e.p.z),i.haze=i.storm?.38:l?.36:o?.7:n==="spring"&&s>11&&s<16?.81:1;const h=e.p.x,u=e.p.z;if(a){Kn.uSL.value.set(h+Math.sin(r*.23)*20,u+Math.cos(r*.23)*20,0,1);let p=h,_=u,m=1/0;for(const[g,M]of e.w.port.lights){const w=(h-g)**2+(u-M)**2;w<m&&(m=w,p=g,_=M)}i.flood.position.set(p,28,_),i.flood.intensity=m<6400?2400:0}else i.flood.intensity=0,Kn.uSL.value.w=0;const d=r/xt.tideMin+t.phase*7.3,f=(d-Math.round(d))*xt.tideMin;for(const p of i.sea.children){if(!p.name.startsWith("ship-"))continue;const _=p.userData.berth;if(!_)continue;if(e.r.job?.p.berth===_.id){p.visible=!0,e.s?.kind!=="sail"&&p.position.set(0,0,0);continue}const m=_.a[0]|0,g=(m+Math.round(d))%2===0,M=Math.max(0,(g?f:-f)+m%20-10),w=M*.98,T=(g?1:-1)*M*M*.04;p.visible=M<94,p.position.set(w*_.out[0]+T*_.dir[0],0,w*_.out[1]+T*_.dir[1])}}function OM({seed:i,heat:e=1,cargo:t="wheat",capacityT:n,swell:s}){const r=Hn("lighter:"+i),a=n??Math.round(r.range(Rt.capacityT[0],Rt.capacityT[1])/100)*100,o=Math.round(a*r.range(.82,.95)/10)*10,l=r.int(Rt.grabs[0],Rt.grabs[1]);return{v:1,cargo:t,cap:a,target:o,grabT:o/l,holds:[0,0,0,0,0,0],zone:2,t:0,nextGrab:Rt.grabEveryS,swell:s??r.range(Rt.swellDeg[0],Rt.swellDeg[1])*(.7+e*.12),seed:i,grabs:0,stats:{spilledT:0,claims:0,loadedT:0},over:!1}}const BM=i=>i.reduce((e,t)=>e+t,0),zi=i=>BM(i.holds),ec=i=>(i.holds[1]+i.holds[3]+i.holds[5]-(i.holds[0]+i.holds[2]+i.holds[4]))*Rt.listPerT*(1200/i.cap),tc=i=>(i.holds[4]+i.holds[5]-(i.holds[0]+i.holds[1]))*Rt.trimPerT*(1200/i.cap),pd=i=>i.swell*Math.sin(i.t*.9)*Math.sin(i.t*.23+1),HM=i=>+(Rt.lightDraftM+(Rt.fullDraftM-Rt.lightDraftM)*zi(i)/i.cap).toFixed(2);function Hh(i,e){i.zone=Math.max(0,Math.min(5,e))}function VM(i,e){if(i.over)return i;if(i.t+=e,i.nextGrab-=e,i.nextGrab<=0){const t=Hn(`${i.seed}:grab:${i.grabs++}`),n=Math.min(i.grabT*t.range(.85,1.15),i.target-zi(i));i.holds[i.zone]+=n,i.nextGrab+=Rt.grabEveryS;const s=Math.abs(ec(i)+pd(i)),r=Math.abs(tc(i));if(s>Rt.listMaxDeg||r>Rt.trimMaxDeg){const a=n*Rt.spillShare;i.holds[i.zone]-=a,i.stats.spilledT+=a,i.stats.claims+=1}i.stats.loadedT=Math.round(zi(i)),zi(i)>=i.target-.5&&(i.over=!0)}return i}const GM=i=>Math.max(0,Math.min(1,zi(i)/i.target-Math.min(.5,i.stats.claims*.06)));function WM(i,e,t,n=0){const s=e+Rt.clearanceM;return t.map(r=>{const a=r.chartM+On(i,n),o=a>=s;let l=null;for(let c=1;c<=760;c+=1)if(r.chartM+On(i+c,n)>=s!==o){l=c;break}return{en:r.en,depthM:+a.toFixed(1),needM:+s.toFixed(1),open:o,changeInMin:l}})}function $M(i,e,t,n=0){const s=e+Rt.clearanceM;return t+On(i,n)>=s?{ok:!0,waitMin:0}:{ok:!1,waitMin:tf(i,t,s,n)??9999}}function XM({seed:i,rig:e="gantry",moves:t=12,heat:n=1,signaller:s=!1,load:r=!1,windKph:a=15}){const o=Hn("hook:"+i),l=e==="gantry"?nt.gantryX:nt.derrickX,c=e==="gantry"?8:5,h=e==="gantry"?38:24,u=Array.from({length:c},(m,g)=>{const M=o.int(2,5);return{x:l.shipFrom+(l.shipTo-l.shipFrom)*(g+.5)/c,n:M,top:md(e)+M*2.6}}),d=[];let f=o.range(4,10);const p=44/Math.min(1.6,.85+n*.12);for(let m=0;m<t+4;m++)d.push({t:Math.round(f),lane:m%2?"B":"A"}),f+=p*o.range(.7,1.3);const _=[];for(f=o.range(nt.gust.everyS[0],nt.gust.everyS[1]);f<900;)_.push({t:Math.round(f),f:o.range(nt.gust.forceN[0],nt.gust.forceN[1])*(.6+a/50)*(o.chance(.5)?1:-1)}),f+=o.range(nt.gust.everyS[0],nt.gust.everyS[1])*(1.6-Math.min(.8,n*.12));return{v:1,rig:e,H:h,X:l,cells:u,load:r,goal:t,trailers:d,nextTrailer:0,lanes:{A:null,B:null},gusts:_,signaller:s,x:l.laneA,vx:0,L:12,th:0,om:0,carry:!1,t:0,warn:null,stats:{moves:0,knocks:0,waitS:0,grounded:0,sway:0},over:!1}}const md=i=>i==="gantry"?1.5:2.5,qM=1.45,yl=i=>({x:i.x+i.L*Math.sin(i.th),y:i.H-i.L*Math.cos(i.th)});function nc(i){if(!i.carry){const t=ZM(i);return t?{x:t.x,y:t.top,kind:"cell"}:null}const e=i.lanes.A!==null?"A":i.lanes.B!==null?"B":null;return e?{x:i.X["lane"+e],y:qM+2.6,kind:"trailer",lane:e}:{x:i.X.apron,y:2.6,kind:"apron"}}const ZM=i=>{let e=null;for(const t of i.cells)t.n>0&&(!e||t.top>e.top||t.top===e.top&&t.x<e.x)&&(e=t);return e},KM=(i,e)=>{const t=i.cells.find(n=>Math.abs(n.x-e.x)<1.4);return t&&e.y<t.top+nt.cellClearM};function YM(i,e,t={}){if(i.over)return i;i.t+=e;const n=(t.trolley||0)*nt.trolleyMax,s=Math.max(-1.3*e,Math.min(nt.trolleyAcc*e,n-i.vx)),r=s/e;i.vx+=s,i.x+=i.vx*e,i.x=Math.max(i.X.apron-6,Math.min(i.X.shipTo+4,i.x)),i.L=Math.max(nt.ropeMin,Math.min(nt.ropeMax,i.L-(t.hoist||0)*nt.hoistMax*e));let a=0;const o=i.gusts.find(u=>i.t>=u.t&&i.t<u.t+nt.gust.lastS);o&&(a=o.f),i.warn=i.gusts.find(u=>u.t>i.t&&u.t-i.t<nt.gust.warnS)?"gust":null;const l=yl(i);if(KM(i,l))i.th=0,i.om=0;else{const u=-(nt.g/i.L)*Math.sin(i.th)-r/i.L*Math.cos(i.th)-nt.damping*i.om+a/i.L;i.om+=u*e,i.th+=i.om*e}for(i.stats.sway=Math.max(i.stats.sway,Math.abs(i.L*Math.sin(i.th)));i.nextTrailer<i.trailers.length&&i.trailers[i.nextTrailer].t<=i.t;){const u=i.trailers[i.nextTrailer++];i.lanes[u.lane]===null?i.lanes[u.lane]={since:i.t}:i.trailers.push({t:Math.round(i.t+20),lane:u.lane})}i.carry&&i.lanes.A===null&&i.lanes.B===null&&(i.stats.waitS+=e);const c=nc(i),h=yl(i);if(c&&h.y<=c.y+.02){const u=(t.hoist||0)<0?nt.hoistMax*Math.abs(t.hoist):0,d=Math.abs(h.x-c.x),f=Math.abs(i.L*Math.sin(i.th)),p=i.signaller?nt.landTolSignallerM:nt.landTolM;i.L=Math.min(i.L,i.H-c.y-.01),u>nt.knockSpeed||(d>p*2.5||f>nt.landSwingM*2.5)&&c.kind!=="cell"?(i.stats.knocks+=1,i.L-=1.6,i.om+=.15*Math.sign(i.th||1)):d<=p&&f<=nt.landSwingM&&u<=nt.landSpeed&&(t.act||t.auto)&&jM(i,c)}return i.stats.moves>=i.goal&&(i.over=!0),i}function jM(i,e){if(!i.carry){const t=i.cells.find(n=>n.x===e.x);t.n-=1,t.top-=2.6,i.carry=!0;return}i.carry=!1,i.stats.moves+=1,e.kind==="trailer"?i.lanes[e.lane]=null:i.stats.grounded+=1}const JM=i=>i.stats.moves?i.t/i.stats.moves:0;function QM(i){const e=i.stats.moves?Math.min(1.1,nt.moveTargetS/JM(i)):0;return Math.max(0,Math.min(1,e*(i.stats.moves/i.goal)-i.stats.knocks*.08-i.stats.grounded*.05))}function gd(i){const e=nc(i);if(!e)return;const t=yl(i),n=e.x-t.x,s=t.y-e.y,r=t.x-i.x,a=Math.abs(n)<=(i.signaller?nt.landTolSignallerM:nt.landTolM)&&Math.abs(r)<=nt.landSwingM&&s<=.02;return{q:t,t:e,dx:n,dy:s,swing:r,ready:a}}const Zi=(i,e,t,n)=>{const s=new An(i,e,t),r=new Ie(n),a=s.attributes.position.count,o=new Nt(new Float32Array(a*3),3);for(let l=0;l<a;l++)o.setXYZ(l,r.r,r.g,r.b);return s.setAttribute("color",o),new Ct(s,Oi)};class ex{constructor(e,t){this.scene=e,this.kit=t,this.ghost.material=new Ji({color:"#86C5AE",transparent:!0,opacity:.38,depthWrite:!1}),this.group.add(this.bedA,this.bedB,this.head,this.wire,this.load,this.aim,this.ghost),this.head.castShadow=this.load.castShadow=!0,e.add(this.group,this.pilot,this.tugs)}scene;kit;group=new vt;head=Zi(2.4,.6,12,"#cfb45a");wire=Zi(.14,1,.14,"#474840");load=Zi(2.42,2.6,12,fi[0]);aim=Zi(2.5,.16,12,"#e6e3d8");bedA=Zi(2.44,1.35,12.4,"#474840");bedB=Zi(2.44,1.35,12.4,"#474840");ghost=Zi(2.5,2.6,12,"#86C5AE");pilot=new vt;tugs=new vt;async boats(){const[e,t]=await Promise.all([this.kit.get("tug"),this.kit.get("pilot_launch")]);this.pilot.add(t.clone()),this.tugs.add(e.clone(),e.clone()),this.tugs.children[0].position.z=42,this.tugs.children[1].position.z=-42}update(e,t){const n=e.s,s=e.r.sim,r=e.berth;if(this.group.visible=n?.kind==="hook",this.pilot.visible=this.tugs.visible=n?.kind==="sail",!n||!r||!(this.group.visible||this.pilot.visible))return;const a=(r.a[0]+r.b[0])/2,o=(r.a[1]+r.b[1])/2,l=Math.atan2(...r.dir);if(this.pilot.visible){!this.pilot.children.length&&!this.pilot.userData.pending&&(this.pilot.userData.pending=!0,this.boats());const d=e.r.stageProgress/nt.departS,f=d*42,p=d*d*76,_=a+r.out[0]*f+r.dir[0]*p,m=o+r.out[1]*f+r.dir[1]*p;this.tugs.rotation.y=this.pilot.rotation.y=l,this.tugs.position.set(_+r.out[0]*40,t.position.y,m+r.out[1]*40),this.pilot.position.set(_+r.out[0]*49+r.dir[0]*55,t.position.y,m+r.out[1]*49+r.dir[1]*55);const g=t.getObjectByName("ship-"+r.id);g&&g.position.set(_-a,0,m-o);return}const c=gd(s);if(!c)return;const{q:h,t:u}=c;this.group.position.set(a,Tt,o),this.group.rotation.y=Math.atan2(-r.out[1],r.out[0]),this.bedA.visible=!!s.lanes.A,this.bedB.visible=!!s.lanes.B,this.bedA.position.set(s.X.laneA,.675,0),this.bedB.position.set(s.X.laneB,.675,0),this.head.position.set(h.x,h.y,0),this.load.position.set(h.x,h.y-1.6,0),this.load.visible=s.carry,this.wire.position.set((h.x+s.x)/2,(h.y+s.H)/2,0),this.wire.scale.y=s.L,this.wire.rotation.z=s.th,this.aim.position.set(u.x,u.y,0),this.ghost.visible=s.signaller,this.ghost.position.set(u.x,u.y-1.3,0)}dispose(){this.group.traverse(e=>{e instanceof Ct&&e.geometry.dispose()}),this.ghost.material.dispose()}}const In=(i,e)=>Math.atan2(i,e),na=(i,e)=>Math.atan2(-e,i);function tx(i,e,t,n,s,r,a){const{size:o,x:l,z:c}=t,h=o/4+1,u=l-o/2,d=c-o/2,f=i.port,p=(y,C,z=0)=>Math.abs(y-l)<o/2+z&&Math.abs(C-c)<o/2+z,_=Object.fromEntries(Object.entries(DM).map(([y,C])=>[y,xn(C)])),m=xn("#8e8670"),g=xn("#9c9078"),M=xn("#7f7764"),w=xn(di.deck),T=(y,C)=>f.blocks.find(z=>{const k=y-z.a[0],V=C-z.a[1],P=k*z.dir[0]+V*z.dir[1],N=k*z.across[0]+V*z.across[1];return P>-1&&P<z.bays*6.45+1&&N>-1&&N<z.rows*2.74+1});{const y=new Ds(o,o,h-1,h-1).rotateX(-Math.PI/2).translate(t.x,0,t.z),C=y.attributes.position,z=new Float32Array(C.count*3),k=new Ie;for(let P=0;P<C.count;P++){const N=e.isPort(C.getX(P),C.getZ(P)),H=N?0:.9,se=C.getX(P)+(_t(P,1)-.5)*H,Z=C.getZ(P)+(_t(P,2)-.5)*H,D=e.edge(se,Z),K=e.ground(se,Z);C.setXYZ(P,se,e.height(se,Z)+(D>0?a:N?0:a*(1-or(0,16,-D))),Z),N&&D<=0?(k.copy(w),T(se,Z)&&k.set(di.yard),k.multiplyScalar(.97+.05*ji(se*.08,Z*.08))):(k.copy(D>0?m:_[K]||_[1]),D<=0&&k.lerp(g,(1-or(0,6,-D))*.9),D>-1.2&&D<1.5&&k.lerp(M,.55),k.multiplyScalar(.95+.1*_t(P,3))),z.set([k.r,k.g,k.b],P*3)}y.setAttribute("color",new Nt(z,3)),y.computeVertexNormals();const V=new Ct(y,ar(new ir({vertexColors:!0,flatShading:!0})));V.receiveShadow=!0,n.add(V)}{const y=new Float32Array(h*h);for(let se=0;se<h;se++)for(let Z=0;Z<h;Z++)y[se*h+Z]=e.edge(u+Z*o/(h-1),d+se*o/(h-1));const C=(se,Z,D)=>{const K=new Fa(se,Z,Z,D,vn);return K.minFilter=K.magFilter=Wt,K.needsUpdate=!0,K},[z,k]=NM[t.water||(e.near.kind==="anchorage"||e.near.key==="mouth"?"sea":"river")],V=xn(z),P=new Float32Array(16).map((se,Z)=>[V.r,V.g,V.b,1][Z%4]),N=new Ds(o,o,h-1,h-1).rotateX(-Math.PI/2),H=new Ct(N,kM({sdf:C(y,h,Ua),tint:C(P,2,wn),origin:new Ye(u,d),size:o,amp:t.waves??.08,sun:new G(...s.dir).normalize(),sunC:xn(s.sun).multiplyScalar(s.sunI/2.7),hemi:xn(s.sky).multiplyScalar(s.hemiI/1.75),clear:k}));H.position.set(t.x,a,t.z),H.name="water",n.add(H)}const R=(y,C,z,k,V,P,N,H=0)=>{const se=new Ct(new An(k,V,P),ar(new ir({color:N})));return se.position.set(y,C,z),se.rotation.y=H,se.castShadow=se.receiveShadow=!0,n.add(se),se};for(const y of f.terminals){const[C,z]=y.quay,k=z[0]-C[0],V=z[1]-C[1],P=Math.hypot(k,V),N=(C[0]+z[0])/2-y.inland[0]*.8,H=(C[1]+z[1])/2-y.inland[1]*.8;if(!p(N,H,P/2+40))continue;const se=na(k/P,V/P);R(N,Tt/2-3,H,P+28,Tt+6,1.8,di.wall,se),R(N+y.inland[0]*1,Tt+.05,H+y.inland[1]*1,P+28,.12,.5,di.yellow,se)}{const y=(z,k,V,P,N,H,se)=>{const Z=[],D=[],K=xn(V),re=[];for(let Ae=1;Ae<z.length;Ae++){const xe=z[Ae-1],ke=z[Ae],Xe=Math.hypot(ke[0]-xe[0],ke[1]-xe[1]),Pe=Math.max(1,Math.round(Xe/2));for(let Ve=Ae===1?0:1;Ve<=Pe;Ve++)re.push([xe[0]+(ke[0]-xe[0])*Ve/Pe,xe[1]+(ke[1]-xe[1])*Ve/Pe])}let oe=null;if(re.forEach((Ae,xe)=>{const ke=re[Math.max(0,xe-1)],Xe=re[Math.min(re.length-1,xe+1)],Pe=Xe[0]-ke[0],Ve=Xe[1]-ke[1],tt=Math.hypot(Pe,Ve)||1,ht=-Ve/tt*k/2,it=Pe/tt*k/2;if(!p(Ae[0],Ae[1],-2)||(se==="lane"||se==="road")&&e.inDepot(...Ae)){oe=null;return}const Yt=e.edge(...Ae),St=Math.max(e.height(...Ae),e.height(Ae[0]+ht,Ae[1]+it),e.height(Ae[0]-ht,Ae[1]-it)),Bt=(Yt>-2?Math.max(2.2,St):St)+P,Lt=[[Ae[0]-ht,Bt,Ae[1]-it],[Ae[0]+ht,Bt,Ae[1]+it],Yt>-1];if(oe){for(const At of[oe[0],Lt[0],oe[1],oe[1],Lt[0],Lt[1]]){Z.push(...At);const B=.97+.06*_t(xe,4);D.push(K.r*B,K.g*B,K.b*B)}if(N)for(const[At,B]of[[oe[0],Lt[0]],[Lt[1],oe[1]]]){const jt=Lt[2]?1.2:.6,ut=xn(Lt[2]?"#b9b7ac":N);for(const mt of[At,[At[0],At[1]-jt,At[2]],B,B,[At[0],At[1]-jt,At[2]],[B[0],B[1]-jt,B[2]]])Z.push(...mt),D.push(ut.r,ut.g,ut.b)}}oe=Lt}),!Z.length)return;const ie=new nn;ie.setAttribute("position",new cn(Z,3)),ie.setAttribute("color",new cn(D,3)),ie.computeVertexNormals();const be=new Ct(ie,Oi);if(be.receiveShadow=!0,n.add(be),H){const Ae=[];let xe=0;for(let Pe=1;Pe<z.length;Pe++){const Ve=z[Pe-1],tt=z[Pe],ht=Math.hypot(tt[0]-Ve[0],tt[1]-Ve[1]);for(let it=-xe;it<ht;it+=H)if(it>=0){const Yt=it/ht,St=Ve[0]+(tt[0]-Ve[0])*Yt,Bt=Ve[1]+(tt[1]-Ve[1])*Yt;p(St,Bt,-4)&&Ae.push([St,Bt,In(tt[0]-Ve[0],tt[1]-Ve[1])])}xe=(xe+ht)%H}const ke=new ts(new An(.2,.04,2.6),ar(new ir({color:di.line})),Math.max(1,Ae.length)),Xe=new dt;Ae.forEach(([Pe,Ve,tt],ht)=>{Xe.position.set(Pe,Math.max(2.2,e.height(Pe,Ve))+P+.05,Ve),Xe.rotation.y=tt,Xe.updateMatrix(),ke.setMatrixAt(ht,Xe.matrix)}),ke.count=Ae.length,ke.frustumCulled=!1,n.add(ke)}},C={main:["#74787a","#a59c84",8],road:["#87877f","#a59c84",0],lane:["#aa977a","#9c8a6c",0],yard:[di.lane,null,9],quay:[di.lane,null,0],gate:["#7c7f80",null,6]};for(const z of e.lines)y(z.p,ou[z.c],C[z.c][0],["yard","quay","gate"].includes(z.c)?.03:z.c==="lane"?.14:.28,C[z.c][1],C[z.c][2],z.c)}const b=(y,C,z,k=0,V=1,P=null,N=null)=>{p(C,z,10)&&r(y,C,P??e.height(C,z),z,k,V,N)},v=[...t.people||[],...t.cars||[],...t.boats||[]].map(y=>[t.x+(y.x||0),t.z+(y.z||0),y.keep||5]),E=(t.clear||[]).map(([y,C,z])=>[t.x+y,t.z+C,z]),F=(y,C,z,k=3)=>{for(const[V,P]of v){const N=(y-V+(C-P))*.7071,H=Math.abs(y-V-(C-P))*.7071;if(N>-k&&N<z*1.5+2&&H<k+2)return!0}if(E.some(([V,P,N])=>Math.hypot(y-V,C-P)<N))return!0;for(let V=2;V<z*1.3;V+=3){const P=y-V*.707,N=C-V*.707;if(e.road(P,N)[0]<-.4||e.edge(P,N)>1.5||e.isPort(P,N))return!0}return!1},I=t.dense??1;for(let y=d+4;y<d+o-4;y+=8)for(let C=u+4;C<u+o-4;C+=8){const z=Math.floor(C/8),k=Math.floor(y/8),V=_t(z,k,9),P=_t(z,k,10),N=C+(_t(z,k,11)-.5)*4,H=y+(_t(z,k,12)-.5)*4,se=e.edge(N,H),Z=e.ground(N,H),D=P*6.283,K=.85+.35*_t(z,k,13),[re]=e.road(N,H);if(!(Math.hypot(N-5036,H-2233)<31||e.isPort(N,H)||E.some(([oe,ie,be])=>Math.hypot(N-oe,H-ie)<be))&&!(se>0)&&!(re<2.2)){if(se>-2.5){V<.2&&b("kash_reeds",N,H,D,K);continue}if(Z===Xn.town){if((z+k)%2&&re>5){let oe=P<.22?"office_a":P<.34?"office_b":P<.5?"flats_a":P<.62?"flats_b":P<.78?"town_block_a":P<.9?"town_block_c":"market_row";const ie={office_a:21,office_b:31,flats_a:18,flats_b:25,town_block_a:11,town_block_c:8,market_row:5}[oe];F(N,H,ie,6)&&(oe=F(N,H,8,5)?F(N,H,4,4)?null:"house_tin":"town_block_c"),oe&&b(oe,N,H,(V<.5?0:1)*Math.PI/2+(ji(N*.002,H*.002)-.5)*.6,.95)}else V<.3&&!F(N,H,7)&&b("rain_tree",N,H,D,K*.8);continue}if(Z===Xn.trees||Z===Xn.mangrove){if(F(N,H,7)){V<.4&&b("banana_clump",N,H,D,K*.9);continue}V<.12&&re>4?b(P<.6?"house_tin":"house_thatch",N,H,Math.floor(P*8)*Math.PI/4):V<.46?b(Z===Xn.mangrove?"keora_mangrove":"mango_tree",N,H,D,K):V<.6?b("rain_tree",N,H,D,K*1.1):V<.74?b("coconut_palm",N,H,D,K):V<.82&&b("banana_clump",N,H,D,K);continue}if(Z===Xn.hill){!F(N,H,9)&&V<.7*I&&b(P<.5?"mango_tree":"rain_tree",N,H,D,K*1.1);continue}if(Z===Xn.field){V<.7&&re>5&&se<-7?b("paddy_plot",C,y,0,.9,e.height(C,y)+.02):V<.8&&!F(N,H,7)&&b("coconut_palm",N,H,D,K);continue}if(Z===Xn.mud){V<.25&&b("kash_reeds",N,H,D,K);continue}Z===Xn.grass&&V<.05&&!F(N,H,7)&&b("rain_tree",N,H,D,K)}}const O=t.port||{},W=(y,C,z)=>fi[Math.floor(_t(y,C,z)*fi.length)];for(const y of f.blocks){const C=[y.a[0]+y.dir[0]*y.bays*3.2+y.across[0]*8,y.a[1]+y.dir[1]*y.bays*3.2+y.across[1]*8];if(!p(...C,y.bays*3.4))continue;const z=(O.fill??.62)*(y.id===O.block?O.blockFill??1:1),k=In(...y.dir),V=Math.floor(y.bays/2);for(let N=0;N<V;N++)for(let H=0;H<y.rows;H++){const se=Math.max(0,Math.min(y.tiers,Math.round(z*y.tiers+(_t(N,H,y.bays*7+y.rows)-.5)*3-(O.low&&O.low.includes(y.id)?2:0)))),Z=y.a[0]+y.dir[0]*(N*12.9+6.45)+y.across[0]*(H*2.74+1.37),D=y.a[1]+y.dir[1]*(N*12.9+6.45)+y.across[1]*(H*2.74+1.37);if(p(Z,D,10))for(let K=0;K<se;K++)b("container_40",Z,D,k,1,Tt+K*2.62,W(N*13+Math.floor(Z),H,K))}const P=[];for(let N=0;N<=V;N++)P.push([y.a[0]+y.dir[0]*N*12.9+y.across[0]*y.rows*1.37,y.a[1]+y.dir[1]*N*12.9+y.across[1]*y.rows*1.37]);for(const[N,H]of P)b("lane_line",N,H,In(...y.across),1,Tt+.04);if(y.kind==="rtg"){const N=O.rtgAt&&O.rtgAt[y.id]!==void 0?O.rtgAt[y.id]:Math.floor(_t(y.bays,y.rows,3)*V)*12.9+6.45,H=y.a[0]+y.dir[0]*N+y.across[0]*10.2,se=y.a[1]+y.dir[1]*N+y.across[1]*10.2;if(b("yard_crane",H,se,na(...y.across),1,Tt),y.reefer)for(let Z=0;Z<V;Z+=2)b("reefer_rack",y.a[0]+y.dir[0]*(Z*12.9+6)-y.across[0]*1.2,y.a[1]+y.dir[1]*(Z*12.9+6)-y.across[1]*1.2,In(...y.dir),1,Tt)}else _t(y.bays,4,5)<.6&&b("reach_stacker",y.a[0]+y.dir[0]*30-y.across[0]*7,y.a[1]+y.dir[1]*30-y.across[1]*7,In(...y.across),1,Tt)}for(const y of f.sheds){const[C,z,,k]=y.p,V=z[0]-C[0],P=z[1]-C[1],N=Math.hypot(V,P),H=V/N,se=P/N,Z=(C[0]+k[0])/2,D=(C[1]+k[1])/2;for(let K=10;K<N-8;K+=20){const re=Z+H*K,oe=D+se*K;p(re,oe,20)&&b("shed_bay",re,oe,In(H,se),1,Tt)}}for(const[y,C]of f.lights)p(y,C,10)&&b("light_tower",y,C,0,1,Tt);for(const y of i.rails)for(let C=1;C<y.length;C++){const z=y[C-1],k=y[C],V=Math.hypot(k[0]-z[0],k[1]-z[1]);for(let P=10;P<V;P+=20){const N=z[0]+(k[0]-z[0])*P/V,H=z[1]+(k[1]-z[1])*P/V;p(N,H,10)&&e.edge(N,H)<0&&b("rail_track",N,H,In(k[0]-z[0],k[1]-z[1]),1,e.height(N,H)+.02)}}for(const y of i.places)if(y.yard&&p(...y.yard.a,220)){const C=y.yard,z=(V,P)=>[C.a[0]+C.dir[0]*V+C.across[0]*P,C.a[1]+C.dir[1]*V+C.across[1]*P],k=[];for(let V=4;V<C.len;V+=8)for(let P=0;P<C.depth;P+=8){const[N,H]=z(V,P);p(N,H,10)&&k.push([N,e.height(N,H)+.06,H])}if(k.length){const V=new ts(new An(8.1,.12,8.1),ar(new ir({color:di.yard})),k.length),P=new dt;k.forEach(([N,H,se],Z)=>{P.position.set(N,H,se),P.rotation.set(0,In(...C.dir),0),P.updateMatrix(),V.setMatrixAt(Z,P.matrix)}),V.receiveShadow=!0,n.add(V)}C.stacks.forEach((V,P)=>{for(let N=0;N<Math.floor(V.bays/2);N++)for(let H=0;H<V.rows;H++){const se=V.a[0]+C.dir[0]*(7+N*13)+C.across[0]*H*2.74,Z=V.a[1]+C.dir[1]*(7+N*13)+C.across[1]*H*2.74,D=Math.floor(_t(N,H,P+50)*(V.tiers+1));for(let K=0;K<D;K++)b("container_40",se,Z,In(...C.dir),1,e.height(se,Z)+.12+K*2.62,W(N+90,H+P*3,K))}}),b("gate_house",...C.gate,na(...C.across),.6,e.height(...C.gate))}for(const y of f.gates)p(...y.p,30)&&b("gate_house",...y.p,na(...y.dir),1,Tt);const j=[];for(const y of f.berths){const C=[(y.a[0]+y.b[0])/2,(y.a[1]+y.b[1])/2];if(!p(...C,160))continue;for(const k of y.bollards)b("bollard",...k,0,1,Tt);const z=y.kind==="gantry"?"feeder":"geared_ship";if(j.push({b:y,k:z,mid:C}),y.kind==="gantry")for(const k of O.cranes?.[y.id]??[.28,.68]){const V=y.a[0]+(y.b[0]-y.a[0])*k+y.out[0]*-3.5,P=y.a[1]+(y.b[1]-y.a[1])*k+y.out[1]*-3.5;b("quay_crane",V,P,In(...y.out),1,Tt)}}{const y=i.place("gate");p(...y.board,30)&&(b("job_board",...y.board,Math.PI*.75,1,e.height(...y.board)),b("tea_stall",...y.stall,Math.PI*.75,1,e.height(...y.stall)))}for(const y of i.places)y.pontoons&&y.pontoons.forEach(([C,z],k)=>{p(C,z,30)&&b("pontoon_ghat",C,z,In(-y.ghat.out[0],-y.ghat.out[1]),1,-.4)}),y.key==="mouth"&&p(y.x,y.z,40)&&b("lighthouse",y.x,y.z,0,1.4),y.key==="gate"&&p(y.x+30,y.z-40,30)&&b("signal_mast",y.x+30,y.z-40,0,1,Tt);return j}function Sl(i,e=!1){const t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new nn;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){const u=i[h];let d=0,f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),f++}if(f!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(e){let p;if(t)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(t){let h=0;const u=[];for(let d=0;d<i.length;++d){const f=i[d].index;for(let p=0;p<f.count;++p)u.push(f.getX(p)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(const h in r){const u=Vh(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(const h in a){const u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){const f=[];for(let _=0;_<a[h].length;++_)f.push(a[h][_][d]);const p=Vh(f);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Vh(i){let e,t,n,s=-1,r=0;for(let c=0;c<i.length;++c){const h=i[c];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}const a=new e(r),o=new Nt(a,t,n);let l=0;for(let c=0;c<i.length;++c){const h=i[c];if(h.isInterleavedBufferAttribute){const u=l/t;for(let d=0,f=h.count;d<f;d++)for(let p=0;p<t;p++){const _=h.getComponent(d,p);o.setComponent(d+u,p,_)}}else a.set(h.array,l);l+=h.count*t}return s!==void 0&&(o.gpuType=s),o}function Gh(i,e){if(e===Xf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===gl||e===Pu){let t=i.getIndex();if(t===null){const r=[],a=i.getAttribute("position");if(a!==void 0){for(let o=0;o<a.count;o++)r.push(o);i.setIndex(r),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}const n=t.count-2,s=[];if(e===gl)for(let r=1;r<=n;r++)s.push(t.getX(0)),s.push(t.getX(r)),s.push(t.getX(r+1));else for(let r=0;r<n;r++)r%2===0?(s.push(t.getX(r)),s.push(t.getX(r+1)),s.push(t.getX(r+2))):(s.push(t.getX(r+2)),s.push(t.getX(r+1)),s.push(t.getX(r)));return s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles."),i.setIndex(s),i.clearGroups(),i}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}function nx(i){const e=new Map,t=new Map,n=i.clone();return vd(i,n,function(s,r){e.set(r,s),t.set(s,r)}),n.traverse(function(s){if(!s.isSkinnedMesh)return;const r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(l){return t.get(l)}),r.bind(r.skeleton,r.bindMatrix)}),n}function vd(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)vd(i.children[n],e.children[n],t)}class ix extends Bs{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new lx(t)}),this.register(function(t){return new cx(t)}),this.register(function(t){return new hx(t)}),this.register(function(t){return new Mx(t)}),this.register(function(t){return new xx(t)}),this.register(function(t){return new yx(t)}),this.register(function(t){return new dx(t)}),this.register(function(t){return new fx(t)}),this.register(function(t){return new px(t)}),this.register(function(t){return new mx(t)}),this.register(function(t){return new ox(t)}),this.register(function(t){return new gx(t)}),this.register(function(t){return new ux(t)}),this.register(function(t){return new _x(t)}),this.register(function(t){return new vx(t)}),this.register(function(t){return new rx(t)}),this.register(function(t){return new Wh(t,Ke.EXT_MESHOPT_COMPRESSION)}),this.register(function(t){return new Wh(t,Ke.KHR_MESHOPT_COMPRESSION)}),this.register(function(t){return new Sx(t)})}load(e,t,n,s){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const c=dr.extractUrlBase(e);a=dr.resolveURL(c,this.path)}else a=dr.extractUrlBase(e);this.manager.itemStart(e);const o=function(c){s?s(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Ju(this.manager);l.setPriority(this.priority),l.setCache(this.cache),l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r;const a={},o={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===_d){try{a[Ke.KHR_BINARY_GLTF]=new bx(e)}catch(u){s&&s(u);return}r=JSON.parse(a[Ke.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new zx(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){const u=r.extensionsUsed[h],d=r.extensionsRequired||[];switch(u){case Ke.KHR_MATERIALS_UNLIT:a[u]=new ax;break;case Ke.KHR_DRACO_MESH_COMPRESSION:a[u]=new Tx(r,this.dracoLoader);break;case Ke.KHR_TEXTURE_TRANSFORM:a[u]=new Ex;break;case Ke.KHR_MESH_QUANTIZATION:a[u]=new wx;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(a),c.setPlugins(o),c.parse(n,s)}parseAsync(e,t){const n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}}function sx(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}function wt(i,e,t){const n=i.json.materials[e];return n.extensions&&n.extensions[t]?n.extensions[t]:null}const Ke={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DIFFUSE_ROUGHNESS:"KHR_materials_diffuse_roughness",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",KHR_MESHOPT_COMPRESSION:"KHR_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class rx{constructor(e){this.parser=e,this.name=Ke.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){const r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){const t=this.parser,n="light:"+e;let s=t.cache.get(n);if(s)return s;const r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e];let c;const h=new Ie(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],_n);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new td(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ed(h),c.distance=u;break;case"spot":c=new bm(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),qn(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),s=Promise.resolve(c),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){const t=this,n=this.parser,r=n.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return n._getNodeRef(t.cache,o,l)})}}class ax{constructor(){this.name=Ke.KHR_MATERIALS_UNLIT}getMaterialType(){return Ji}extendParams(e,t,n){const s=[];e.color=new Ie(1,1,1),e.opacity=1;const r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],_n),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,qt))}return Promise.all(s)}}class ox{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){const n=wt(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}}class lx{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return wt(this.parser,e,this.name)!==null?Vn:null}extendMaterialParams(e,t){const n=wt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatMap",n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"clearcoatRoughnessMap",n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(s.push(this.parser.assignTexture(t,"clearcoatNormalMap",n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){const r=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new Ye(r,r)}return Promise.all(s)}}class cx{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return wt(this.parser,e,this.name)!==null?Vn:null}extendMaterialParams(e,t){const n=wt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return t.diffuseRoughness=n.diffuseRoughnessFactor!==void 0?n.diffuseRoughnessFactor:0,n.diffuseRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"diffuseRoughnessMap",n.diffuseRoughnessTexture)),Promise.all(s)}}class hx{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_DISPERSION}getMaterialType(e){return wt(this.parser,e,this.name)!==null?Vn:null}extendMaterialParams(e,t){const n=wt(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion!==void 0?n.dispersion:0),Promise.resolve()}}class ux{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return wt(this.parser,e,this.name)!==null?Vn:null}extendMaterialParams(e,t){const n=wt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceMap",n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"iridescenceThicknessMap",n.iridescenceThicknessTexture)),Promise.all(s)}}class dx{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_SHEEN}getMaterialType(e){return wt(this.parser,e,this.name)!==null?Vn:null}extendMaterialParams(e,t){const n=wt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];if(t.sheenColor=new Ie(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){const r=n.sheenColorFactor;t.sheenColor.setRGB(r[0],r[1],r[2],_n)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenColorMap",n.sheenColorTexture,qt)),n.sheenRoughnessTexture!==void 0&&s.push(this.parser.assignTexture(t,"sheenRoughnessMap",n.sheenRoughnessTexture)),Promise.all(s)}}class fx{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return wt(this.parser,e,this.name)!==null?Vn:null}extendMaterialParams(e,t){const n=wt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&s.push(this.parser.assignTexture(t,"transmissionMap",n.transmissionTexture)),Promise.all(s)}}class px{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_VOLUME}getMaterialType(e){return wt(this.parser,e,this.name)!==null?Vn:null}extendMaterialParams(e,t){const n=wt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];t.thickness=n.thicknessFactor!==void 0?n.thicknessFactor:0,n.thicknessTexture!==void 0&&s.push(this.parser.assignTexture(t,"thicknessMap",n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;const r=n.attenuationColor||[1,1,1];return t.attenuationColor=new Ie().setRGB(r[0],r[1],r[2],_n),Promise.all(s)}}class mx{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_IOR}getMaterialType(e){return wt(this.parser,e,this.name)!==null?Vn:null}extendMaterialParams(e,t){const n=wt(this.parser,e,this.name);return n===null||(t.ior=n.ior!==void 0?n.ior:1.5,t.ior===0&&(t.ior=1e3)),Promise.resolve()}}class gx{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_SPECULAR}getMaterialType(e){return wt(this.parser,e,this.name)!==null?Vn:null}extendMaterialParams(e,t){const n=wt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];t.specularIntensity=n.specularFactor!==void 0?n.specularFactor:1,n.specularTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularIntensityMap",n.specularTexture));const r=n.specularColorFactor||[1,1,1];return t.specularColor=new Ie().setRGB(r[0],r[1],r[2],_n),n.specularColorTexture!==void 0&&s.push(this.parser.assignTexture(t,"specularColorMap",n.specularColorTexture,qt)),Promise.all(s)}}class vx{constructor(e){this.parser=e,this.name=Ke.EXT_MATERIALS_BUMP}getMaterialType(e){return wt(this.parser,e,this.name)!==null?Vn:null}extendMaterialParams(e,t){const n=wt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return t.bumpScale=n.bumpFactor!==void 0?n.bumpFactor:1,n.bumpTexture!==void 0&&s.push(this.parser.assignTexture(t,"bumpMap",n.bumpTexture)),Promise.all(s)}}class _x{constructor(e){this.parser=e,this.name=Ke.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return wt(this.parser,e,this.name)!==null?Vn:null}extendMaterialParams(e,t){const n=wt(this.parser,e,this.name);if(n===null)return Promise.resolve();const s=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&s.push(this.parser.assignTexture(t,"anisotropyMap",n.anisotropyTexture)),Promise.all(s)}}class Mx{constructor(e){this.parser=e,this.name=Ke.KHR_TEXTURE_BASISU}loadTexture(e){const t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;const r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}}class xx{constructor(e){this.parser=e,this.name=Ke.EXT_TEXTURE_WEBP}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}}class yx{constructor(e){this.parser=e,this.name=Ke.EXT_TEXTURE_AVIF}loadTexture(e){const t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;const a=r.extensions[t],o=s.images[a.source];let l=n.textureLoader;if(o.uri){const c=n.options.manager.getHandler(o.uri);c!==null&&(l=c)}return n.loadTextureImage(e,a.source,l)}}class Wh{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){const t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){const s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const l=s.byteOffset||0,c=s.byteLength||0,h=s.count,u=s.byteStride,d=new Uint8Array(o,l,c);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,d,s.mode,s.filter).then(function(f){return f.buffer}):a.ready.then(function(){const f=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(f),h,u,d,s.mode,s.filter),f})})}else return null}}class Sx{constructor(e){this.name=Ke.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){const t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const s=t.meshes[n.mesh];for(const c of s.primitives)if(c.mode!==Sn.TRIANGLES&&c.mode!==Sn.TRIANGLE_STRIP&&c.mode!==Sn.TRIANGLE_FAN&&c.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],l={};for(const c in a)o.push(this.parser.getDependency("accessor",a[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(const p of u){const _=new $e,m=new G,g=new yi,M=new G(1,1,1),w=new ts(p.geometry,p.material,d);for(let R=0;R<d;R++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,R),l.ROTATION&&g.fromBufferAttribute(l.ROTATION,R),l.SCALE&&M.fromBufferAttribute(l.SCALE,R),w.setMatrixAt(R,_.compose(m,g,M));let T=null;for(const R in l)if(R==="_COLOR_0"){const b=l[R];w.instanceColor=new ya(b.array,b.itemSize,b.normalized)}else if(R!=="TRANSLATION"&&R!=="ROTATION"&&R!=="SCALE"){if(T===null){const v=w.geometry;T=new nn,T.name=v.name;for(const E in v.attributes)T.setAttribute(E,v.attributes[E]);for(const E in v.morphAttributes)T.morphAttributes[E]=v.morphAttributes[E];v.index!==null&&T.setIndex(v.index),T.morphTargetsRelative=v.morphTargetsRelative;for(const E of v.groups)T.addGroup(E.start,E.count,E.materialIndex);v.boundingBox!==null&&(T.boundingBox=v.boundingBox.clone()),v.boundingSphere!==null&&(T.boundingSphere=v.boundingSphere.clone()),T.drawRange.start=v.drawRange.start,T.drawRange.count=v.drawRange.count,T.userData=Object.assign({},v.userData),w.geometry=T}const b=l[R];T.setAttribute(R,new ya(b.array,b.itemSize,b.normalized))}dt.prototype.copy.call(w,p),this.parser.assignFinalMaterial(w),f.push(w)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const _d="glTF",er=12,$h={JSON:1313821514,BIN:5130562};class bx{constructor(e){this.name=Ke.KHR_BINARY_GLTF,this.content=null,this.body=null;const t=new DataView(e,0,er),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==_d)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const s=this.header.length-er,r=new DataView(e,er);let a=0;for(;a<s;){const o=r.getUint32(a,!0);a+=4;const l=r.getUint32(a,!0);if(a+=4,l===$h.JSON){const c=new Uint8Array(e,er+a,o);this.content=n.decode(c)}else if(l===$h.BIN){const c=er+a;this.body=e.slice(c,c+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Tx{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ke.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){const n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},l={},c={};for(const h in a){const u=bl[h]||h.toLowerCase();o[u]=a[h]}for(const h in e.attributes){const u=bl[h]||h.toLowerCase();if(a[h]!==void 0){const d=n.accessors[e.attributes[h]],f=Ts[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,d){s.decodeDracoFile(h,function(f){for(const p in f.attributes){const _=f.attributes[p],m=l[p];m!==void 0&&(_.normalized=m)}u(f)},o,c,_n,d)})})}}class Ex{constructor(){this.name=Ke.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){const n=Math.cos(e.rotation),s=Math.sin(e.rotation);e.matrix.set(e.repeat.x*n,e.repeat.y*s,e.offset.x,-e.repeat.x*s,e.repeat.y*n,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}}class wx{constructor(){this.name=Ke.KHR_MESH_QUANTIZATION}}class Md extends ks{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){const t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=n[r+a];return t}interpolate_(e,t,n,s){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=s-t,u=(n-t)/h,d=u*u,f=d*u,p=e*c,_=p-c,m=-2*f+3*d,g=f-d,M=1-m,w=g-d+u;for(let T=0;T!==o;T++){const R=a[_+T+o],b=a[_+T+l]*h,v=a[p+T+o],E=a[p+T]*h;r[T]=M*R+w*b+m*v+g*E}return r}}const Ax=new yi;class Rx extends Md{interpolate_(e,t,n,s){const r=super.interpolate_(e,t,n,s);return Ax.fromArray(r).normalize().toArray(r),r}}const Sn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Ts={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Xh={9728:kt,9729:Wt,9984:Tu,9985:oa,9986:nr,9987:jn},qh={33071:Yn,33648:ma,10497:Cs},Ao={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},bl={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Li={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Cx={CUBICSPLINE:void 0,LINEAR:_r,STEP:vr},Ro={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Lx(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Kl({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:ki})),i.DefaultMaterial}function Ki(i,e,t){for(const n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function qn(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Px(i,e,t){let n=!1,s=!1,r=!1;for(let c=0,h=e.length;c<h;c++){const u=e[c];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);const a=[],o=[],l=[];for(let c=0,h=e.length;c<h;c++){const u=e[c];if(n){const d=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;a.push(d)}if(s){const d=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;o.push(d)}if(r){const d=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;l.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],d=c[2];return n&&(i.morphAttributes.position=h),s&&(i.morphAttributes.normal=u),r&&(i.morphAttributes.color=d),i.morphTargetsRelative=!0,i})}function Ix(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){const t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Dx(i){let e;const t=i.extensions&&i.extensions[Ke.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Co(t.attributes):e=i.indices+":"+Co(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Co(i.targets[n]);return e}function Co(i){let e="";const t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Tl(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Nx(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const Ux=new $e;class zx{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new sx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"&&typeof navigator.userAgent<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);s=n&&l?parseInt(l[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&a<98?(this.textureLoader=new xm(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new wm(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ju(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType("arraybuffer"),(this.options.withCredentials||this.options.crossOrigin==="use-credentials")&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){const n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:n,userData:{}};return Ki(r,o,s),qn(o,s),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){const e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){const a=t[s].joints;for(let o=0,l=a.length;o<l;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){const a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;const s=n.clone(),r=(a,o)=>{const l=this.associations.get(a);l!=null&&this.associations.set(o,l);for(const[c,h]of a.children.entries())r(h,o.children[c])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){const t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){const s=e(t[n]);if(s)return s}return null}_invokeAll(e){const t=Object.values(this.plugins);t.unshift(this);const n=[];for(let s=0;s<t.length;s++){const r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){const n=e+":"+t;let s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){const n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return n.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){const t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Ke.KHR_BINARY_GLTF].body);const s=this.options;return new Promise(function(r,a){n.load(dr.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){const t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){const s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){const t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){const a=Ao[s.type],o=Ts[s.componentType],l=s.normalized===!0,c=new o(s.count*a);return Promise.resolve(new Nt(c,a,l))}const r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],l=Ao[s.type],c=Ts[s.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=s.byteOffset||0,f=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,p=s.normalized===!0;let _,m;if(f&&f!==u){const g=Math.floor(d/f),M="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+g+":"+s.count;let w=t.cache.get(M);w||(_=new c(o,g*f,s.count*f/h),w=new Op(_,f/h),t.cache.add(M,w)),m=new Wl(w,l,d%f/h,p)}else o===null?_=new c(s.count*l):_=new c(o,d,s.count*l),m=new Nt(_,l,p);if(s.sparse!==void 0){const g=Ao.SCALAR,M=Ts[s.sparse.indices.componentType],w=s.sparse.indices.byteOffset||0,T=s.sparse.values.byteOffset||0,R=new M(a[1],w,s.sparse.count*g),b=new c(a[2],T,s.sparse.count*l);o!==null&&(m=new Nt(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let v=0,E=R.length;v<E;v++){const F=R[v];if(m.setX(F,b[v*l]),l>=2&&m.setY(F,b[v*l+1]),l>=3&&m.setZ(F,b[v*l+2]),l>=4&&m.setW(F,b[v*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=p}return m})}loadTexture(e){const t=this.json,n=this.options,r=t.textures[e].source,a=t.images[r];let o=this.textureLoader;if(a.uri){const l=n.manager.getHandler(a.uri);l!==null&&(o=l)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,n){const s=this,r=this.json,a=r.textures[e],o=r.images[t],l=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);const d=(r.samplers||{})[a.sampler]||{};return h.magFilter=Xh[d.magFilter]||Wt,h.minFilter=Xh[d.minFilter]||jn,h.wrapS=qh[d.wrapS]||Cs,h.wrapT=qh[d.wrapT]||Cs,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==kt&&h.minFilter!==Wt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){const n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(d=>d.clone());const a=s.images[e],o=self.URL||self.webkitURL;let l=a.uri||"",c=!1,h;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)h=n.getDependency("bufferView",a.bufferView).then(function(d){return new Promise(function(f,p){t.parse(d,f,p)})});else{if(a.bufferView!==void 0)l=n.getDependency("bufferView",a.bufferView).then(function(d){c=!0;const f=new Blob([d],{type:a.mimeType});return l=o.createObjectURL(f),l});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");h=Promise.resolve(l).then(function(d){return new Promise(function(f,p){let _=f;t.isImageBitmapLoader===!0&&(_=function(m){const g=new $t(m);g.needsUpdate=!0,f(g)}),t.load(dr.resolveURL(d,r.path),_,void 0,p)})})}const u=h.then(function(d){return c===!0&&o.revokeObjectURL(l),qn(d,a),d.userData.mimeType=a.mimeType||Nx(a.uri),d}).catch(function(d){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),d});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){const r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[Ke.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[Ke.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=r.associations.get(a);a=r.extensions[Ke.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,l)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){const t=e.geometry;let n=e.material;const s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){const o="PointsMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new $u,Bn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(o,l)),n=l}else if(e.isLine){const o="LineBasicMaterial:"+n.uuid;let l=this.cache.get(o);l||(l=new ql,Bn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(o,l)),n=l}if(s||r||a){let o="ClonedMaterial:"+n.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=n.clone(),r&&(l.vertexColors=!0),a&&(l.flatShading=!0),s&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Kl}loadMaterial(e){const t=this,n=this.json,s=this.extensions,r=n.materials[e];let a;const o={},l=r.extensions||{},c=[];if(l[Ke.KHR_MATERIALS_UNLIT]){const u=s[Ke.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),c.push(u.extendParams(o,r,t))}else{const u=r.pbrMetallicRoughness||{};if(o.color=new Ie(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){const d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],_n),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(t.assignTexture(o,"map",u.baseColorTexture,qt)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=Nn);const h=r.alphaMode||Ro.OPAQUE;if(h===Ro.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Ro.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Ji&&(c.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Ye(1,1),r.normalTexture.scale!==void 0)){const u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Ji&&(c.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Ji){const u=r.emissiveFactor;o.emissive=new Ie().setRGB(u[0],u[1],u[2],_n)}return r.emissiveTexture!==void 0&&a!==Ji&&c.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,qt)),Promise.all(c).then(function(){const u=new a(o);return r.name&&(u.name=r.name),qn(u,r),t.associations.set(u,{materials:e}),r.extensions&&Ki(s,u,r),u})}createUniqueName(e){const t=ct.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){const t=this,n=this.extensions,s=this.primitiveCache;function r(o){return n[Ke.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(l){return Zh(l,o,t)})}const a=[];for(let o=0,l=e.length;o<l;o++){const c=e[o],h=Dx(c),u=s[h];if(u)a.push(u.promise);else{let d;c.extensions&&c.extensions[Ke.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=Zh(new nn,c,t),c.mode===Sn.TRIANGLE_STRIP?d=d.then(f=>Gh(f,Pu)):c.mode===Sn.TRIANGLE_FAN&&(d=d.then(f=>Gh(f,gl))),s[h]={primitive:c,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(e){const t=this,n=this.json,s=this.extensions,r=n.meshes[e],a=r.primitives,o=[];for(let l=0,c=a.length;l<c;l++){const h=a[l].material===void 0?Lx(this.cache):this.getDependency("material",a[l].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,p=h.length;f<p;f++){const _=h[f],m=a[f];let g;const M=c[f];if(m.mode===Sn.TRIANGLES||m.mode===Sn.TRIANGLE_STRIP||m.mode===Sn.TRIANGLE_FAN||m.mode===void 0){const w=r.isSkinnedMesh===!0,T=_.hasAttribute("skinIndex")&&_.hasAttribute("skinWeight");w&&T===!1&&console.warn("THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled."),g=w&&T?new $p(_,M):new Ct(_,M),g.isSkinnedMesh===!0&&g.normalizeSkinWeights()}else if(m.mode===Sn.LINES)g=new Wu(_,M);else if(m.mode===Sn.LINE_STRIP)g=new Zl(_,M);else if(m.mode===Sn.LINE_LOOP)g=new Kp(_,M);else if(m.mode===Sn.POINTS)g=new Yp(_,M);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(g.geometry.morphAttributes).length>0&&Ix(g,r),g.name=t.createUniqueName(r.name||"mesh_"+e),qn(g,r),m.extensions&&Ki(s,g,m),t.assignFinalMaterial(g),u.push(g)}for(let f=0,p=u.length;f<p;f++)t.associations.set(u[f],{meshes:e,primitives:f});if(u.length===1)return r.extensions&&Ki(s,u[0],r),u[0];const d=new vt;r.extensions&&Ki(s,d,r),t.associations.set(d,{meshes:e});for(let f=0,p=u.length;f<p;f++)d.add(u[f]);return d})}loadCamera(e){let t;const n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new mn(yp.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new Ba(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),qn(t,n),Promise.resolve(t)}loadSkin(e){const t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){const r=s.pop(),a=s,o=[],l=[];for(let c=0,h=a.length;c<h;c++){const u=a[c];if(u){o.push(u);const d=new $e;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new $l(o,l)})}loadAnimation(e){const t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],l=[],c=[],h=[];for(let u=0,d=s.channels.length;u<d;u++){const f=s.channels[u],p=s.samplers[f.sampler],_=f.target,m=_.node,g=s.parameters!==void 0?s.parameters[p.input]:p.input,M=s.parameters!==void 0?s.parameters[p.output]:p.output;_.node!==void 0&&(a.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",g)),l.push(this.getDependency("accessor",M)),c.push(p),h.push(_))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const d=u[0],f=u[1],p=u[2],_=u[3],m=u[4],g=[];for(let w=0,T=d.length;w<T;w++){const R=d[w],b=f[w],v=p[w],E=_[w],F=m[w];if(R===void 0)continue;R.updateMatrix&&R.updateMatrix();const I=n._createAnimationTracks(R,b,v,E,F);if(I)for(let O=0;O<I.length;O++)g.push(I[O])}const M=new fm(r,void 0,g);return qn(M,s),M})}createNodeMesh(e){const t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){const a=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let l=0,c=s.weights.length;l<c;l++)o.morphTargetInfluences[l]=s.weights[l]}),a})}loadNode(e){const t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),a=[],o=s.children||[];for(let c=0,h=o.length;c<h;c++)a.push(n.getDependency("node",o[c]));const l=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),l]).then(function(c){const h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,Ux)});for(let f=0,p=u.length;f<p;f++)h.add(u[f]);if(h.userData.pivot!==void 0&&u.length>0){const f=h.userData.pivot,p=u[0];h.pivot=new G().fromArray(f),h.position.x-=f[0],h.position.y-=f[1],h.position.z-=f[2],p.position.set(0,0,0),delete h.userData.pivot}return h})}_loadNodeShallow(e){const t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];const r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],l=s._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&o.push(l),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(c){return s._getNodeRef(s.cameraCache,r.camera,c)})),s._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){o.push(c)}),this.nodeCache[e]=Promise.all(o).then(function(c){let h;if(r.isBone===!0?h=new Gu:c.length>1?h=new vt:c.length===1?h=c[0]:h=new dt,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(r.name&&(h.userData.name=r.name,h.name=a),qn(h,r),r.extensions&&Ki(n,h,r),r.matrix!==void 0){const u=new $e;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);if(!s.associations.has(h))s.associations.set(h,{});else if(r.mesh!==void 0&&s.meshCache.refs[r.mesh]>1){const u=s.associations.get(h);s.associations.set(h,{...u})}return s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){const t=this.extensions,n=this.json.scenes[e],s=this,r=new vt;n.name&&(r.name=s.createUniqueName(n.name)),qn(r,n),n.extensions&&Ki(t,r,n);const a=n.nodes||[],o=[];for(let l=0,c=a.length;l<c;l++)o.push(s.getDependency("node",a[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++){const d=l[h];d.parent!==null?r.add(nx(d)):r.add(d)}const c=h=>{const u=new Map;for(const[d,f]of s.associations)(d instanceof Bn||d instanceof $t)&&u.set(d,f);return h.traverse(d=>{const f=s.associations.get(d);f!=null&&u.set(d,f)}),u};return s.associations=c(r),r})}_createAnimationTracks(e,t,n,s,r){const a=[],o=e.name?e.name:e.uuid,l=[];function c(f){f.morphTargetInfluences&&l.push(f.name?f.name:f.uuid)}Li[r.path]===Li.weights?(c(e),e.isGroup&&e.children.forEach(c)):l.push(o);let h;switch(Li[r.path]){case Li.weights:h=Sr;break;case Li.rotation:h=br;break;case Li.translation:case Li.scale:h=Ta;break;default:n.itemSize===1?h=Sr:h=Ta;break}const u=s.interpolation!==void 0?Cx[s.interpolation]:_r,d=this._getArrayFromAccessor(n);for(let f=0,p=l.length;f<p;f++){const _=new h(l[f]+"."+Li[r.path],t.array,d,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(_),a.push(_)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){const n=Tl(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){const s=this instanceof br?Rx:Md;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function kx(i,e,t){const n=e.attributes,s=new Si;if(n.POSITION!==void 0){const o=t.json.accessors[n.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(s.set(new G(l[0],l[1],l[2]),new G(c[0],c[1],c[2])),o.normalized){const h=Tl(Ts[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=e.targets;if(r!==void 0){const o=new G,l=new G;for(let c=0,h=r.length;c<h;c++){const u=r[c];if(u.POSITION!==void 0){const d=t.json.accessors[u.POSITION],f=d.min,p=d.max;if(f!==void 0&&p!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(p[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(p[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(p[2]))),d.normalized){const _=Tl(Ts[d.componentType]);l.multiplyScalar(_)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}i.boundingBox=s;const a=new si;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=a}function Zh(i,e,t){const n=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(l){i.setAttribute(o,l)})}for(const a in n){const o=bl[a]||a.toLowerCase();o in i.attributes||s.push(r(n[a],o))}if(e.indices!==void 0&&!i.index){const a=t.getDependency("accessor",e.indices).then(function(o){i.setIndex(o)});s.push(a)}return je.workingColorSpace!==_n&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${je.workingColorSpace}" not supported.`),qn(i,e),kx(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Px(i,e.targets,t):i})}class Fx{constructor(e){this.assets=e}assets;files=new Map;loader=new ix;loaded=new Map;merged=new Map;async init(){const e=await fetch(this.assets.url("ctg-port/models/manifest.json")).then(t=>t.json());for(const t of e)this.files.set(t.name,t.file)}get(e){return this.loaded.has(e)||this.loaded.set(e,this.loader.loadAsync(this.assets.url("ctg-port/models/"+this.files.get(e))).then(({scene:t})=>(t.traverse(n=>{["lower_sit","hat_mathal","hat_gamcha","cargo"].includes(n.name)&&(n.visible=!1),n instanceof Ct&&(n.material=Oi,n.castShadow=n.receiveShadow=!0)}),t.updateMatrixWorld(!0),t))),this.loaded.get(e)}async detail(e,t){const n=await this.geometry(e);if(t===0||n.attributes.position.count<90)return n;const s=e+":"+t;if(!this.merged.has(s)){if(n.computeBoundingBox(),e==="container_40"||e==="container_20"){const _=n.boundingBox,m=_.getSize(new G),g=_.getCenter(new G),M=new An(m.x-.04,m.y-.04,m.z-.04).translate(g.x,g.y,g.z).toNonIndexed(),w=new Nt(new Float32Array(M.attributes.position.count*3),3);for(let b=0;b<w.count;b++){const v=M.attributes.normal.getY(b)>0?.91:.82;w.setXYZ(b,v,v,v)}if(M.setAttribute("color",w),t===2)return this.merged.set(s,M),M;const T=[M];for(const b of[-1,1])for(let v=1;v<=4;v++){const E=new An(.045,m.y-.12,.09).translate(g.x+b*(m.x-.04)/2,g.y,_.min.z+v*m.z/5).toNonIndexed();E.setAttribute("color",new Nt(new Float32Array(E.attributes.position.count*3).fill(.64),3)),T.push(E)}const R=Sl(T);return this.merged.set(s,R),R}const r=n.boundingBox.getSize(new G),a=Math.max(r.x,r.y,r.z)/(t===1?40:14),o=n.attributes.position,l=n.attributes.color,c=[],h=[],u=[new G,new G,new G],d=new G,f=new G;for(let _=0;_<o.count;_+=3){for(let m=0;m<3;m++)u[m].fromBufferAttribute(o,_+m).divideScalar(a).round().multiplyScalar(a);if(!(d.subVectors(u[1],u[0]).cross(f.subVectors(u[2],u[0])).lengthSq()<1e-6))for(let m=0;m<3;m++)c.push(u[m].x,u[m].y,u[m].z),h.push(l.getX(_+m),l.getY(_+m),l.getZ(_+m))}const p=new nn;p.setAttribute("position",new cn(c,3)),p.setAttribute("color",new cn(h,3)),p.computeVertexNormals(),this.merged.set(s,p)}return this.merged.get(s)}async geometry(e){if(!this.merged.has(e)){const t=[];if(e==="lane_line"){const n=new An(.18,.03,17.6),s=new Ie(di.line),r=new Nt(new Float32Array(n.attributes.position.count*3),3);for(let a=0;a<r.count;a++)r.setXYZ(a,s.r,s.g,s.b);n.setAttribute("color",r),t.push(n)}else(await this.get(e)).traverseVisible(s=>{if(s instanceof Ct){const r=s.geometry.index?s.geometry.toNonIndexed():s.geometry.clone();t.push(r.applyMatrix4(s.matrixWorld))}});this.merged.set(e,t.length===1?t[0]:Sl(t))}return this.merged.get(e)}dispose(){for(const e of this.merged.values())e.dispose();for(const e of this.loaded.values())e.then(t=>t.traverse(n=>{n instanceof Ct&&n.geometry.dispose()}))}}function ia(i,e,t,n,s){const r=new Map,a=new dt;function o(c,h,u,d,f=0,p=1,_=null){const m=Math.hypot(h-t,d-n)/s,g=["feeder","geared_ship","bulk_carrier","quay_crane","yard_crane"].includes(c);if(!g&&m>1.85)return;const M=g||m<(innerWidth<900?.26:.52)?0:m<(innerWidth<900?.75:1)?1:2;c=c+"|"+M,a.position.set(h,u,d),a.rotation.y=f,a.scale.setScalar(p),a.updateMatrix(),r.has(c)||r.set(c,[]),r.get(c).push({matrix:a.matrix.clone(),color:_})}async function l(){const c=[];if(await Promise.all([...r].map(async([h,u])=>{const[d,f]=h.split("|"),p=await i.detail(d,Number(f));if(u.length===1&&!u[0].color&&d!=="lane_line"&&p.attributes.position.count<12e3&&!e.name){const g=p.index?p.toNonIndexed():p,M=new nn;for(const w of["position","normal","color"]){const T=g.getAttribute(w),R=T.count,b=new Nt(new Float32Array(R*3),3);for(let v=0;v<R;v++)b.setXYZ(v,T.getX(v),T.getY(v),T.getZ(v));M.setAttribute(w,b)}c.push(M.applyMatrix4(u[0].matrix));return}const _=new ts(p,Oi,u.length);_.castShadow=d!=="lane_line"&&f!=="2"&&(f==="0"||innerWidth>=900),_.receiveShadow=!0,_.name=d,_.userData.shared=!0;const m=new Ie;u.forEach(({matrix:g,color:M},w)=>{_.setMatrixAt(w,g),M&&_.setColorAt(w,m.set(M))}),e.add(_)})),c.length){const h=new Ct(Sl(c),Oi);h.receiveShadow=h.castShadow=!0,e.add(h)}}return{put:o,flush:l}}function Kh(i){i.removeFromParent(),i.traverse(e=>{e instanceof ts&&e.dispose(),!(!(e instanceof Ct)||e.userData.shared)&&(e.geometry.dispose(),e.material!==Oi&&(e.material instanceof xi&&(e.material.uniforms.uS.value.dispose(),e.material.uniforms.uT.value.dispose()),e.material.dispose()))})}class Ox{constructor(e,t){this.h=e,this.w=t,this.kit=new Fx(e.assets),this.rig=new ex(this.scene,this.kit);const{sun:n,scene:s,sky:r}=this;n.castShadow=!0,n.shadow.mapSize.setScalar(innerWidth<900?1024:2048),n.shadow.bias=-6e-4,n.shadow.normalBias=.12,s.add(n,n.target,r,this.actor,this.flood);const a=new Float32Array(600*6);for(let o=0;o<600;o++){const l=_t(o,22)*168-84,c=_t(o,23)*65-10,h=_t(o,24)*168-84;a.set([l,c,h,l-.64,c-1.8,h+.3],6*o)}this.rain.geometry.setAttribute("position",new Nt(a,3)),s.add(this.rain),this.setMood("day")}h;w;scene=new Up;camera=new Ba(-1,1,1,-1,1,1400);focusPoint={x:0,z:0};frame={scene:this.scene,camera:this.camera};haze=1;flood=new ed("#fff8ec",0,95);sun=new td;sky=new ym;rig;kit;patch=new vt;sea=new vt;traffic=new Map;loading=new Set;dummy=new dt;lighter=new vt;rain=new Wu(new nn,new ql({color:"#cfdcd8",transparent:!0,opacity:.5}));storm=!1;boat=new vt;motor=new vt;motorised=!1;actor=new vt;body=new vt;truck=new vt;trailer=new vt;cargo=new vt;deckHeight=new Map;bike=new vt;region;busy=!1;centre={x:1/0,z:1/0,view:0,level:0};width=0;height=0;viewM=50;mood=xl.day;setMood(e){const t=this.mood=xl[e];this.sky.color.set(t.sky),this.sky.groundColor.set(t.ground),this.sky.intensity=t.hemiI,this.sun.color.set(t.sun),this.sun.intensity=t.sunI,this.scene.background=new Ie(t.fog);const n=this.sea.getObjectByName("water");if(n){const s=n.material.uniforms;s.uSunC.value.set(t.sun).multiplyScalar(t.sunI/2.7),s.uHemi.value.set(t.sky).multiplyScalar(t.hemiI/1.75),s.uAmp.value=e==="storm"?1.2:.12}Kn.uTint.value.fromArray(t.tint),Kn.uFogC.value.set(t.fog)}async start(e,t){await this.kit.init(),await Promise.all([this.rebuild(e,t,Dt.footViewM),this.dress(e)])}async dress(e){const[t,n,s,r,a]=await Promise.all([e.who,"bicycle","prime_mover","trailer_40","container_40"].map(c=>this.kit.get(c)));this.trailer.removeFromParent(),this.truck=s.clone(),this.trailer=r.clone(),this.cargo=a.clone(),this.trailer.add(this.cargo),this.cargo.position.copy(this.trailer.getObjectByName("cargo_0").position),this.scene.add(this.trailer),this.actor.clear(),this.body=t.clone(),this.bike=n.clone(),this.body.scale.setScalar(Dt.eyeM),this.actor.add(this.body,this.bike,this.truck);const[o,l]=await Promise.all(["sampan","motorbike"].map(c=>this.kit.get(c)));this.boat=o.clone(),this.motor=l.clone(),this.actor.add(this.boat,this.motor)}async rebuild(e,t,n){if(this.busy)return;this.busy=!0;const s=Math.round(e.x/8)*8,r=Math.round(e.z/8)*8,a=Math.ceil((n*Math.max(2.9,innerWidth/innerHeight*1.6)+96)/16)*16,o=new vt,l=new vt;try{const c=await this.w.region(s,r,a/2+24,t),h=ia(this.kit,o,s,r,n),u=ia(this.kit,l,s,r,n),d=(t-.5)*2*xt.springAmpM,f=tx(this.w,c,{x:s,z:r,size:a,people:[{}]},o,this.mood,h.put,d);jd(this.w,c,s,r,a,h.put,u.put);const p=this.w.place("gate");if(Math.hypot(s-p.x,r-p.z)<a)for(const[m,g,M,w]of[["sardar",2,-3,-1],["docker_woman",-4,-3,.6],["tally_clerk",-2,-7,0],["lasher",-5,1,2],["bicycle",-6,5,1],["rickshaw",10,-12,-1],["stall_keeper",21,-22,2],["bus",29,7,.7]])h.put(m,p.x+g,c.height(p.x+g,p.z+M),p.z+M,w,1.18);await Promise.all(f.map(async({b:m,k:g,mid:M})=>{const w=await this.kit.get(g),T=Math.atan2(...m.dir),R=g==="feeder"?16.25:15,b=M[0]+m.out[0]*R,v=M[1]+m.out[1]*R,E=new vt;E.userData.berth=m,E.name="ship-"+m.id,l.add(E);const F=ia(this.kit,E,s,r,n),I=new vt;I.name="deck",E.add(I);const O=ia(this.kit,I,s,r,n);F.put(g,b,0,v,T),this.deckHeight.set(m.id,w.getObjectByName("bay_1").position.y);const W=new G,j=new G(0,1,0),y=g==="feeder"?10:8;for(let C=0;C<7;C++){const z=w.getObjectByName("bay_"+C);if(z){z.getWorldPosition(W).applyAxisAngle(j,T);for(let k=0;k<y;k++){const V=(k-(y-1)/2)*2.5;for(let P=0;P<Math.round((y===10?3:1)+(_t(C,k,m.a[0]|0)-.5)*2);P++)O.put("container_40",b+W.x+m.out[0]*V,W.y+.3+P*2.62,v+W.z+m.out[1]*V,T,1,fi[Math.floor(_t(C,k,P+31)*fi.length)])}}}await Promise.all([F.flush(),O.flush()])}));const _=o.getObjectByName("water");_&&(_.position.y=0,l.add(_)),o.add(l),await Promise.all([h.flush(),u.flush()]),this.region=c,this.centre={x:s,z:r,view:n,level:t},Kh(this.patch),this.patch=o,this.sea=l,this.scene.add(o)}finally{this.busy=!1}}update(e){this.rig.update(e,this.sea),this.rain.visible=this.storm,this.rain.visible&&this.rain.position.set(e.p.x-e.r.min%1*5,7-e.r.min%1*18,e.p.z);const t=e.s?.kind==="storm";t!==this.storm&&(this.storm=t,this.setMood(t?"storm":"day")),FM(this,e),document.body.classList.contains("reduced")&&(this.rain.visible=!1,Kn.uSL.value.w=0),this.lighter.visible=e.p.mode==="lighter";const n=e.s?.kind==="load";if(this.lighter.visible&&!this.lighter.userData.loading&&(this.lighter.userData.loading=!0,this.kit.get("lighter").then(s=>{this.lighter.add(s.clone()),this.scene.add(this.lighter)})),this.lighter.visible){const s=e.r.sim;if(this.lighter.position.set(e.p.x,this.sea.position.y,e.p.z),this.lighter.rotation.set(0,e.p.angle,0,"YXZ"),n){this.lighter.rotation.z=(ec(s)+pd(s))*Math.PI/180,this.lighter.rotation.x=tc(s)*Math.PI/180;const r=this.lighter.getObjectByName("cargo");r&&(r.visible=!0,r.scale.y=Math.max(.01,zi(s)/s.cap))}}this.workDeck(e),this.motorised=e.r.tools.bike===2;for(const s of this.traffic.values())s.count=0;for(const s of e.traffic.cars){if(Math.hypot(s.x-e.p.x,s.z-e.p.z)>this.viewM*1.7)continue;const r=s.kind,a=this.traffic.get(r);if(!a){this.loading.has(r)||(this.loading.add(r),this.kit.geometry(r).then(l=>{const c=new ts(l,Oi,40);c.count=0,c.frustumCulled=!1,c.castShadow=c.receiveShadow=!0,this.traffic.set(r,c),this.scene.add(c)}));continue}const o=this.dummy;o.position.set(s.x,s.y,s.z),o.rotation.y=s.angle,o.updateMatrix(),a.setMatrixAt(a.count++,o.matrix),a.instanceMatrix.needsUpdate=!0}}activeDeck;workingId="";workDeck(e){const t=e.s?.kind==="hook",n=e.s?.kind==="lash"||t,s=e.berth;if(this.activeDeck&&(this.activeDeck.visible=n),!n&&this.workingId){const d=this.sea.getObjectByName("ship-"+this.workingId)?.getObjectByName("deck");d&&(d.visible=!0),this.workingId=""}if(!n||!s)return;const r=this.sea.getObjectByName("ship-"+s.id)?.getObjectByName("deck");if(!r)return;if(r.visible=!1,this.workingId=s.id,!this.activeDeck){this.loading.has("deck")||(this.loading.add("deck"),this.kit.geometry("container_40").then(d=>{const f=this.activeDeck=new ts(d,Oi,96);f.frustumCulled=!1,f.count=0,f.castShadow=f.receiveShadow=!0,this.scene.add(f)}));return}const a=this.activeDeck,o=e.r.sim,l=this.dummy;a.count=0;const c=(s.a[0]+s.b[0])/2,h=(s.a[1]+s.b[1])/2,u=(this.deckHeight.get(s.id)??10.6)+.3+(e.level-.5)*2*xt.springAmpM;if(t)for(let d=0;d<o.cells.length;d++){const f=o.cells[d];for(let p=0;p<f.n;p++)l.position.set(c+f.x*s.out[0],u+nt.boxM*p,h+f.x*s.out[1]),l.rotation.y=Math.atan2(...s.dir),l.updateMatrix(),a.setMatrixAt(a.count,l.matrix),a.setColorAt(a.count++,this.boxTint.set(fi[(d*7+p)%fi.length]))}else for(let d=0;d<o.bays;d++)for(let f=0;f<o.across;f++){const p=s.kind==="geared"?47.75-d*26.5:42.429-d*15.714,_=(s.kind==="geared"?15:16.25)+(f-(o.across-1)/2)*2.5,m=o.stacks[d][f];for(let g=0;g<m.tiers-m.lifted;g++){const M=o.crane.bay===d&&o.crane.i===f&&g===m.tiers-m.lifted-1;l.position.set(c+p*s.dir[0]+_*s.out[0],u+2.62*g+(M?o.crane.cycle*1.5:0),h+p*s.dir[1]+_*s.out[1]),l.rotation.y=Math.atan2(...s.dir),l.updateMatrix(),a.setMatrixAt(a.count,l.matrix),a.setColorAt(a.count++,this.boxTint.set(fi[(d*17+f*7+g)%fi.length]))}}a.instanceMatrix.needsUpdate=!0,a.instanceColor&&(a.instanceColor.needsUpdate=!0)}boxTint=new Ie;draw(e,t,n,s){const r=this.centre,a=e.px+(e.x-e.px)*t,o=e.pz+(e.z-e.pz)*t,l=this.region,c=e.mode==="lighter"?Dt.waterViewM:e.mode==="hook"&&this.rig.group.visible?Dt.craneViewM:e.mode==="hook"?Dt.truckViewM:e.mode==="sampan"?Dt.waterViewM:e.mode==="deck"?Dt.deckViewM:e.mode==="truck"?Dt.truckViewM:e.mode==="bike"?Dt.rideViewM:Dt.footViewM;!this.busy&&(Math.hypot(r.x-a,r.z-o)>Dt.refreshM||Math.abs(r.level-s)>Dt.tideStep||r.view!==c)&&this.rebuild(e,s,c);const h=e.mode==="bike",u=e.mode==="sampan"||e.mode==="lighter"?(s-.5)*2*xt.springAmpM:e.mode==="deck"?(this.deckHeight.get(e.berth)??10)+(s-.5)*2*xt.springAmpM+.35:l.isPort(a,o)?Tt:Math.max(l.height(a,o),l.edge(a,o)>0?2.2:0);if(this.sea.position.y=(s-.5)*2*xt.springAmpM,this.actor.visible=e.mode!=="hook"&&e.mode!=="lighter",this.actor.position.set(a,u+.14,o),this.actor.rotation.y=e.angle,this.body.visible=e.mode!=="truck",this.truck.visible=this.trailer.visible=e.mode==="truck",this.cargo.visible=e.cargo,this.truck.visible){const p=this.truck.getObjectByName("fifth_wheel").position,_=this.trailer.getObjectByName("king_pin").position;this.trailer.rotation.y=e.trailer,this.trailer.position.set(a+Math.sin(e.angle)*p.z-Math.sin(e.trailer)*_.z,u+.14+p.y-_.y,o+Math.cos(e.angle)*p.z-Math.cos(e.trailer)*_.z)}this.boat.visible=e.mode==="sampan",this.bike.visible=h&&!this.motorised,this.motor.visible=h&&this.motorised,this.body.position.y=this.boat.visible?.5:h?.15:document.body.classList.contains("reduced")?0:Math.abs(Math.sin(e.stride))*.08;const d=this.body.getObjectByName("leg_l"),f=this.body.getObjectByName("leg_r");return d&&f&&(d.rotation.x=Math.sin(e.stride)*.45,f.rotation.x=-d.rotation.x),this.follow(a,u,o,e,c,n,s),this.frame}follow(e,t,n,s,r,a,o){const{camera:l,sun:c,mood:h}=this,u=this.region,d=this.h.renderer.domElement,f=d.width/d.height;if(this.width!==d.width||this.height!==d.height||this.viewM!==r){this.width=d.width,this.height=d.height,this.viewM=r,l.left=-r*f/2,l.right=-l.left,l.top=r/2,l.bottom=-r/2,l.updateProjectionMatrix();const m=r*1.35;Object.assign(c.shadow.camera,{near:1,far:600,left:-m,right:m,top:m,bottom:-m}),c.shadow.camera.updateProjectionMatrix()}Kn.uTime.value=a,Kn.uFocus.value.set(e,0,n),Kn.uFog.value.set(r*1.45*this.haze,r*2.5*this.haze);const p=qd(u,e,n,s.mode,r,o,this.focusPoint);if(e=p.x,n=p.z,s.mode==="hook"&&this.rig.group.visible){const m=Math.sin(this.rig.group.rotation.y),g=Math.cos(this.rig.group.rotation.y),M=r*f*(innerWidth<=900?.2:.14);e+=M*g,n-=M*m,t+=13,l.position.set(e+m*465,t+205,n+g*465),l.lookAt(e,t,n)}else{if(s.mode==="deck"||s.mode==="hook"){const m=r*f*(innerWidth<=900?.139:.104);e+=m,n-=m}l.position.set(e+350,t+350,n+350),l.lookAt(e,t,n)}const _=c.shadow.mapSize.x/(r*2.7);e=Math.round(e*_)/_,n=Math.round(n*_)/_,c.target.position.set(e,0,n),c.position.set(e+h.dir[0]*220,h.dir[1]*220,n+h.dir[2]*220)}dispose(){this.activeDeck?.dispose(),this.rain.geometry.dispose(),this.rain.material.dispose(),this.rig.dispose();for(const e of this.traffic.values())e.dispose();Kh(this.patch),this.kit.dispose(),this.sun.shadow.dispose(),this.scene.clear()}}const xd=()=>({x:5041.9,z:2237,px:5041.9,pz:2237,angle:.8,vx:0,vz:0,speed:0,mode:"foot",cargo:!1,trailer:0,who:"docker",stride:0});function Mt(i,e,t,n="foot"){i.x=i.px=e,i.z=i.pz=t,i.vx=i.vz=i.speed=0,i.mode=n}function El(i,e,t,n,s,r){if(n<1||s<1||n>=i.man.worldM[0]-1||s>=i.man.worldM[1]-1)return!1;const a=e.edge(n,s,r);if(t.mode==="sampan"||t.mode==="lighter")return a>2;const[o,l]=e.road(n,s);if(a>0&&!(o<0&&["main","road"].includes(l))||t.mode!=="foot"&&!e.isPort(n,s)&&o>6&&Number(e.road(t.x,t.z)[0])<o&&o>Number(e.road(t.x,t.z)[0])+.001)return!1;if(o<0)return!0;for(const c of i.port.blocks){const h=n-c.a[0],u=s-c.a[1],d=h*c.dir[0]+u*c.dir[1],f=h*c.across[0]+u*c.across[1];if(d>0&&d<Math.floor(c.bays/2)*12.9&&f>0&&f<c.rows*2.74)return!1}for(const c of i.port.gates){const h=n-c.p[0],u=s-c.p[1],d=h*c.dir[0]+u*c.dir[1],f=Math.abs(h*c.dir[1]-u*c.dir[0]);if(t.mode!=="foot"&&Math.abs(d)<.6&&f>Dt.gateWidthM/2&&f<110)return!1}return!0}function Bx(i,e,t,n,s,r,a=1){const o=i.input,l=o.held("fast"),c=o.axis("moveX"),h=o.axis("moveZ"),u=(n.mode==="bike"?l?Dt.bikeSprintMps:hn.bike:l?hn.run:hn.foot)*a,d=Math.SQRT1_2*u/Math.max(1,Math.hypot(c,h)),f=Math.min(1,Dt.accelerationPerS*r);n.vx+=((c+h)*d-n.vx)*f,n.vz+=((h-c)*d-n.vz)*f;const p=n.x+n.vx*r,_=n.z+n.vz*r;El(e,t,n,p,n.z,s)?n.x=p:n.vx=0,El(e,t,n,n.x,_,s)?n.z=_:n.vz=0,n.speed=Math.hypot(n.vx,n.vz),n.speed>.05&&(n.angle=Math.atan2(n.vx,n.vz),n.stride+=n.speed*r*4)}function yd(i,e,t,n,s,r,a=1){const o=i.input.axis("moveX"),l=-i.input.axis("moveZ"),c=(l>0?n.cargo?hn.truck:Tn.emptyMps:Tn.reverseMps)*a*l;n.speed+=(c-n.speed)*Math.min(1,r/(Math.abs(c)>Math.abs(n.speed)?Tn.truckAccelS:Tn.truckBrakeS)),n.angle-=o*r*Tn.truckTurnDegS*Math.PI/180*(n.speed<-.1?-1:1),n.trailer+=Math.sin(n.angle-n.trailer)*Math.abs(n.speed)*r/Tn.trailerLengthM;const h=n.x+Math.sin(n.angle)*n.speed*r,u=n.z+Math.cos(n.angle)*n.speed*r;El(e,t,n,h,u,s)?(n.x=h,n.z=u):n.speed=0}function Hx({seed:i,heat:e=1,spots:t,highWaterS:n}){const s=Hn("storm:"+i),r=[];let a=0;const o=(u,d,f={})=>r.push({id:u+ ++a,kind:u,x:d.x,z:d.z,need:En.work[u],done:0,...f});for(const u of s.shuffle(t.blocks).slice(0,s.int(3,3+Math.floor(e/1.5))))o("stack",u);for(const u of s.shuffle(t.cranes).slice(0,s.int(2,3)))o("crane",u);for(const u of s.shuffle(t.lighters).slice(0,s.int(1,2)))o("lighter",u);for(const u of s.shuffle(t.sheds).slice(0,s.int(1,2)))o("shed",u);const l=n??Math.round(s.range(150,260));o("lines",s.pick(t.berths),{onlyAfter:l-40,onlyBefore:l+50});const c=Math.round(s.range(En.alert3To4S[0],En.alert3To4S[1])),h=Math.round(s.range(En.landfallS[0],En.landfallS[1])-e*12);return{v:1,tasks:r,t:0,alert:3,to4:c,land:h,hw:l,crew:[],stats:{done:0},over:!1}}const Sd=(i,e)=>e.kind==="lighter"?i.t<i.to4:e.kind==="lines"?i.t>=e.onlyAfter&&i.t<=e.onlyBefore:i.t<i.land;function Yh(i,e,t,n=1){const s=i.tasks.find(r=>r.id===e);return!s||s.done>=s.need||!Sd(i,s)?!1:(s.done=Math.min(s.need,s.done+t*n),s.done>=s.need?(s.by=i.t,i.stats.done+=1,!0):!1)}function Vx(i,e){return i.t+=e,i.t>=i.to4&&(i.alert=4),i.t>=i.land&&(i.over=!0),i}function wa(i){const e=n=>En.weight[n.kind],t=i.tasks.reduce((n,s)=>n+e(s),0);return i.tasks.reduce((n,s)=>n+(s.done>=s.need?e(s):0),0)/t}const Gx=i=>Math.min(1,wa(i)/En.winShare),Wx=(i,e)=>Sd(i,e);function jh(i,e){if(e<=0)return;const t=Zt.time(i.r,e,!1);i.h.events.emit("host:resume",{skip:e}),t&&"short"in t&&i.punch()}function $x(i){const{w:e,r:t,s:n,p:s}=i,r=t.job;if(n?.kind==="load"){const a=e.places[n.site].ships[0].head*Math.PI/180;Mt(s,n.x-28*Math.cos(a),n.z+28*Math.sin(a),"lighter"),s.angle=a,t.sim=OM({seed:r.id,heat:r.heat,cargo:r.p.cargo})}if(n?.kind==="bar"&&(t.sim={index:0,clear:0,draft:i.tally.draft,chart:e.channel.bars.slice().reverse(),travel:0}),n?.kind==="unload"&&Mt(s,n.x,n.z,"lighter"),n?.kind==="storm"){const a=([h,u])=>({x:h,z:u}),o=e.port.berths.map(h=>a(h.a)),l={blocks:e.port.blocks.map(h=>a(h.a)),cranes:o.slice(-8),lighters:i.sites.filter(h=>h.ghat),sheds:e.port.sheds.map(h=>a(h.p[0])),berths:o},c=La(t.min+60,t.phase).min-t.min;t.sim={...Hx({seed:r.id,heat:r.heat,spots:l,highWaterS:c<420?c:void 0}),selected:0,crewId:"",mine:"",trip:0},n.p.alert>=4&&(t.sim.alert=4,t.sim.to4=0)}}function Xx(i,e){const t=i.r.sim;i.action.startsWith("hold")&&Hh(t,Number(i.action.slice(4)));for(const[n,s]of[["left",-1],["right",1],["up",-2],["down",2]])i.pressed(n)&&Hh(t,t.zone+s);if(i.pressed("crew")&&ni(i.r).sendCrew&&(t.trim=!t.trim),i.pressed("second")&&(t.nextGrab=Math.min(t.nextGrab,1)),t.trim){const n=t.holds.indexOf(Math.min(...t.holds)),s=t.holds.indexOf(Math.max(...t.holds)),r=Math.min(e*Rt.crewTps,(t.holds[s]-t.holds[n])/2);t.holds[n]+=r,t.holds[s]-=r}VM(t,e),t.over&&(i.tally.tonnes=zi(t),i.tally.result=GM(t),Object.assign(i.tally,{draft:HM(t)}),i.next())}function qx(i,e){const{p:t,r:n}=i,s=n.sim,r=s.chart[s.index];if(s.travel>0){s.travel-=e,s.travel<=0&&(Mt(t,r.at[0],r.at[1],"lighter"),s.index++,s.index===s.chart.length?i.next():i.checkpoint());return}const a=$M(n.min,s.draft,r.chartM,n.phase),o=As(n).night&&!ni(n).nightBar;if(i.pressed("second")){jh(i,o?(1800-As(n).ofDay)%1440:a.ok?10:a.waitMin+1);return}if(i.pressed("act")){if(o){i.say("Wait for dawn or bring the sareng");return}if(!a.ok){i.tally.result*=2/3,i.say("Aground · Wait for the flood",6),jh(i,a.waitMin+Rt.aground.liftS);return}s.travel=Rt.travelS}}function Zx(i,e){const{r:t,p:n}=i,s=t.sim;i.action.startsWith("task")&&(s.selected=Number(i.action.slice(4))),i.pressed("up")&&(s.selected=(s.selected+s.tasks.length-1)%s.tasks.length),i.pressed("down")&&(s.selected=(s.selected+1)%s.tasks.length);const r=s.tasks[s.selected];if(i.pressed("crew")&&ni(t).sendCrew&&(s.crewId=r.id),i.pressed("act")&&(s.mine=r.id,s.trip=Math.min(En.pickupS,Math.hypot(r.x-n.x,r.z-n.z)/En.moveMps)),s.crewId&&Yh(s,s.crewId,e,En.crewRate)&&(s.crewId=""),s.mine){const a=s.tasks.find(o=>o.id===s.mine);s.trip>0?(s.trip-=e,s.trip<=0&&Mt(n,a.x,a.z)):Yh(s,s.mine,e,i.slow)&&(s.mine="",i.say("Secured · "+a.kind))}Vx(s,e),(s.over||wa(s)===1)&&(i.tally.result=Gx(s),wa(s)>=En.winShare?i.next():i.finish(!1))}function Kx(i,e){switch(i.s?.kind){case"load":Xx(i,e);break;case"bar":qx(i,e);break;case"unload":if(i.pressed("act")){const t=i.w.place("banglabazar");Mt(i.p,...t.road),i.next()}break;case"storm":Zx(i,e);break;default:return!1}return!0}function Yx({seed:i,heat:e=1,gang:t=0,rain:n=!1,night:s=!1,lamp:r=!1,gloves:a=0}){const o=Hn("deck:"+i),l=o.int(2,Math.min(4,2+Math.floor(e/1.5))),c=o.int(6,8),h=Array.from({length:l},()=>Array.from({length:c},()=>{const u=o.int(1,3);return{tiers:u,rods:u>=2?4:0,locks:u,open:!1,lifted:0}}));return{v:1,bays:l,across:c,stacks:h,t:0,me:{bay:0,i:0,busy:0,on:null},gang:Array.from({length:t},(u,d)=>({bay:0,i:c-1-d,busy:0,on:null})),crane:{bay:0,i:0,wait:0,cycle:0,over:null},rate:(1+a)*(n?1-Fn.rainSlow:1)*(s&&!r?.6:1),danger:0,stats:{idleS:0,opened:0,lifts:0,warnings:0,stops:0},over:!1}}const jx=i=>i.rods*Fn.rodS+i.locks*Fn.lockS,Jh=(i,e)=>[i*Fn.bayGapM,e*Fn.stackGapM],Jx=(i,e)=>{const[t,n]=Jh(i.bay,i.i),[s,r]=Jh(e.bay,e.i);return(Math.abs(s-t)+Math.abs(r-n))/Fn.walkMps};function Qx(i){for(let e=0;e<i.bays;e++)for(let t=0;t<i.across;t++){const n=i.stacks[e][t];if(n.lifted<n.tiers)return{bay:e,i:t}}return null}function bd(i,e,t,n){const s=i.stacks[t][n];if(s.open)return 0;const r=Jx(e,{bay:t,i:n})+jx(s)/(e===i.me?i.rate:i.rate*Fn.gangRate);return e.bay=t,e.i=n,e.busy=r,e.on=[t,n],r}function e2(i,e){i.t+=e;for(const a of[i.me,...i.gang])if(a.on&&(a.busy-=e,a.busy<=0)){const o=i.stacks[a.on[0]][a.on[1]];o.open||(o.open=!0,o.rods=0,o.locks=0,i.stats.opened+=1),a.on=null,a.busy=0}const t=i.crane,n=Qx(i);if(!n)return i.over=!0,i;t.bay=n.bay,t.i=n.i;const s=i.stacks[n.bay][n.i],r=!i.me.on&&i.me.bay===n.bay&&i.me.i===n.i;return r&&s.open?(i.danger+=e,i.danger>Fn.dangerWarnS?(i.stats.stops+=1,i.danger=0,t.cycle=0,i.stats.idleS+=6,i.t+=6):i.danger<=e&&(i.stats.warnings+=1)):i.danger=0,s.open?(r||(t.cycle+=e,t.cycle>=Fn.craneCycleS&&(t.cycle-=Fn.craneCycleS,s.lifted+=1,i.stats.lifts+=1)),i):(i.stats.idleS+=e,t.cycle=0,i)}const t2=i=>Math.max(0,Math.min(1,1-i.stats.idleS/Math.max(1,i.t)*1.4-i.stats.stops*.15));function n2(i,e){const t=new Set([i.me,...i.gang].filter(r=>r.on).map(r=>r.on.join())),n=[];for(let r=0;r<i.bays;r++)for(let a=0;a<i.across;a++)n.push([r,a]);const s=n.findIndex(([r,a])=>r===i.crane.bay&&a===i.crane.i);return n.slice(Math.max(0,s)).find(([r,a])=>!i.stacks[r][a].open&&!t.has(r+","+a))||null}function i2(i){const e=i.r.sim;if(ni(i.r).sendGang&&(i.pressed("crew")&&(e.sent=!e.sent),!!e.sent)){for(const t of e.gang)if(!t.on){const n=n2(e);n&&bd(e,t,n[0],n[1])}}}function s2(i){const{r:e,p:t,s:n}=i,s=e.job;if(n?.kind==="hook")e.sim=XM({seed:s.id,rig:n.p.rig,moves:n.p.n,heat:s.heat,signaller:ni(e).guide,windKph:s.twists.includes("wind")?42:12}),Mt(t,n.x,n.z,"hook");else if(n?.kind==="sail"){Mt(t,n.x,n.z,"hook");const r=s.highWater.min;e.sim={due:e.min>r+1?La(e.min+5,e.phase).min:r,underway:!1,readyAtS:e.jobClockS}}}function r2(i,e,t){const n=e+nt.deckPadM+(t-.5)*2*xt.springAmpM-Tt,s=i.deckM??md(i.rig);i.rig==="derrick"&&(i.H+=n-s);for(const r of i.cells)r.top=n+r.n*nt.boxM;i.deckM=n}function a2(i,e){const t=i.deckHeight.get(i.berth.id);t!==void 0&&r2(i.r.sim,t,i.level);const{r:n,i:s}=i,r=n.sim;if(!nc(r)){i.next();return}const o=r.stats.knocks,l=r.carry;i.pressed("second")&&(r.precise=!r.precise);const c=r.precise||s.held("fast")?.23:1,h=s.axis("trolley")*c,u=-s.axis("hoist")*c;YM(r,e*i.slow,{trolley:h,hoist:u,act:i.pressed("act")||s.held("act")}),r.stats.knocks>o&&i.say("Knock · Ease the hoist"),l!==r.carry&&i.checkpoint(),r.over&&(i.tally.moves+=r.stats.moves,i.tally.result=QM(r),i.next())}function o2(i,e){const{r:t}=i,n=t.sim;if(!n.underway&&t.min<n.due&&i.pressed("act")){const s=n.due-t.min,r=Zt.time(t,s,!1);if(i.h.events.emit("host:resume",{skip:s}),r&&"short"in r&&(i.punch(),t.over))return}t.min>=n.due&&(n.underway=!0),n.underway&&(t.stageProgress+=e,t.stageProgress>nt.departS&&(t.jobClockS=n.readyAtS??t.jobClockS,i.next()))}const l2=["bus","prime_mover","covered_van","rickshaw","cng","reach_stacker"];class c2{cars=[];centre={x:-1e3,z:-1e3};tick(e,t,n){const{p:s}=e;if(Math.hypot(s.x-this.centre.x,s.z-this.centre.z)>80){this.centre.x=s.x,this.centre.z=s.z,this.cars=this.cars.filter(r=>Math.hypot(s.x-r.x,s.z-r.z)<220);for(const r of t.lines)if(["yard","main","quay","gate","road"].includes(r.c))for(let a=1;a<r.p.length&&this.cars.length<40;a++){const o=r.p[a-1],l=r.p[a],c=l[0]-o[0],h=l[1]-o[1],u=Math.hypot(c,h);if(u<25)continue;const d=r.c==="quay"?Et.spacingM/2:Et.spacingM;for(let f=18;f<u;f+=d){const p=o[0]+c*f/u,_=o[1]+h*f/u,m=Math.hypot(p-s.x,_-s.z);if(m>Et.spawnM||m<65||this.cars.some(M=>Math.hypot(p-M.x,_-M.z)<d*.65))continue;const g=this.cars.length;this.cars.push({kind:r.c==="yard"||r.c==="quay"?["prime_mover","reach_stacker","bus"][g%3]:l2[g%5],x:p,z:_,y:2.4,a:o,b:l,t:f,length:u,angle:Math.atan2(c,h),speed:Et.trafficMps,age:0,blocked:0,warning:0,near:1/0})}}}for(let r=this.cars.length-1;r>=0;r--){const a=this.cars[r],o=s.x-a.x,l=s.z-a.z,c=Math.hypot(o,l);if(c>260||a.t>=a.length){this.cars.splice(r,1);continue}a.age+=n;const h=o*Math.sin(a.angle)+l*Math.cos(a.angle);if(a.blocked=h>0&&h<24&&Math.abs(o*Math.cos(a.angle)-l*Math.sin(a.angle))<3?a.blocked+n:0,a.blocked<Et.stopS&&(a.t+=n*a.speed),a.x=a.a[0]+Math.sin(a.angle)*a.t,a.z=a.a[1]+Math.cos(a.angle)*a.t,a.y=Math.max(2.4,t.height(a.x,a.z))+.2,!(a.age<yn.warnS||!e.r.job||!["drive","gate","haul","go"].includes(e.s?.kind||""))){if(c<Et.warningM&&s.mode==="truck"?(a.warning||e.say("Traffic ahead · Brake",yn.warnS),a.warning+=n):a.warning=0,a.warning>=yn.warnS&&c<Et.contactM&&Math.abs(s.speed)>3&&s.mode==="truck"){e.finish(!1);return}c<7?a.near=Math.min(a.near,c):a.near<Et.closeM&&a.near>Et.contactM&&Math.abs(s.speed)>1&&(e.say("+"+Zt.near(e.r,1-a.near/Et.closeM)+" Close pass",1),a.near=1/0)}}}}function Td(i,e){let t=1/0,n=i.places[0];for(const s of i.places){const r=Math.hypot(e.x-s.x,e.z-s.z)/(s.r||400);r<t&&(t=r,n=s)}return n}function ic(i,e,t){const[n,s]=i.geo.toLonLat(e.x,e.z),[r,a]=i.geo.toLonLat(t.x,t.z),[o,l]=i.man.lens.mPerDeg;return Math.round(Math.hypot((n-r)*o,(s-a)*l))}const mi=-1;function h2({seed:i,heat:e=1,tiers:t=rt.tiers,reefer:n=!1,jobS:s,rail:r=!1}){const a=Hn("yard:"+i),o=rt.rows,l=rt.bays,c=Array.from({length:l},()=>Array.from({length:o},()=>[])),h={};let u=0;const d=b=>{const v="B"+ ++u;return h[v]={id:v,tint:a.int(0,7),w:a.weighted([1,2,3],E=>[3,4,2][E-1]),...b},v},f=s??Math.round(a.range(rt.jobS[0],rt.jobS[1])),p=f/60,_=a.range(rt.fill[0],rt.fill[1])*Math.min(1,.85+e*.05);for(let b=0;b<l;b++)for(let v=0;v<o;v++){const E=Math.round(_*t+a.range(-1.2,1.2));for(let F=0;F<Math.max(0,Math.min(t-1,E));F++){const I=a.chance(.08),O=a.chance(.06),W=d({out:I?999:Math.round(O?a.range(.5,p):a.range(p+2,p*4)),hold:I,reefer:n&&v<rt.reeferRows&&a.chance(.5)});c[b][v].push(W)}}for(const b of c)for(const v of b)a.chance(.5)&&v.sort((E,F)=>h[F].out-h[E].out);const m=[a.int(1,l-2)];for(const b of m)for(const v of c[b])for(const E of v.splice(a.chance(.4)?1:0))delete h[E];const g=[];let M=a.range(6,18);for(;M<f-30;)g.push({t:Math.round(M),kind:"in",box:d({out:+(M/60+a.range(1.2,a.chance(.85)?p*.8:p*3)).toFixed(1),reefer:n&&a.chance(.25),from:"quay"})}),M+=a.range(rt.inboundEveryS[0],rt.inboundEveryS[1])/Math.min(1.5,.8+e*.12);const w=Object.values(h).filter(b=>!b.hold).sort((b,v)=>b.out-v.out);M=a.range(20,40);const T=[];for(;M<f-20;)T.push(Math.round(M)),M+=a.range(rt.callEveryS[0],rt.callEveryS[1])/Math.min(1.5,.8+e*.12);const R=w.filter(b=>!g.some(v=>v.box===b.id)||!0).map(b=>({x:b,key:b.out+a.range(-1.2,rt.callNoiseH)})).sort((b,v)=>b.key-v.key);for(const b of T){const v=R.filter(E=>!E.used&&(!E.x.from||g.find(F=>F.box===E.x.id).t+70<b));if(!v.length)break;v[0].used=!0,g.push({t:b,kind:"call",box:v[0].x.id})}if(r)for(const b of g)b.kind==="call"&&(b.kind="wagon");return g.sort((b,v)=>b.t-v.t),{v:1,rows:o,bays:l,tiers:t,S:c,boxes:h,events:g,next:0,t:0,T:f,plan:m,crane:{bay:0,row:mi,carry:null,from:null},lane:[],warm:{},stats:{moves:0,rehandles:0,served:0,late:0,waitS:0,claims:0,idleS:0},over:!1}}const u2=(i,e,t)=>{const n=i.S[e][t];return n.length?n[n.length-1]:null};function Ed(i,e){for(let n=0;n<i.bays;n++)for(let s=0;s<i.rows;s++){const r=i.S[n][s].indexOf(e);if(r>=0)return[n,s,r]}const t=i.lane.find(n=>n.box===e);return t?[t.bay,mi,0]:null}function d2(i,e,t){const n=i.crane,s=Math.abs(e-n.bay)*rt.bayM,r=Math.abs(t-n.row)*rt.rowM,a=Math.max(i.tiers,3)*rt.tierM;return(s>0?rt.gantryStartS+s/rt.gantryMps:0)+r/rt.trolleyMps+2*a/rt.hoistMps*.55+rt.lockS}function wd(i,e,t){const n=i.crane;return n.carry===null?t===mi?i.lane.some(r=>r.bay===e&&r.kind==="in")?"":"Nothing to lift":u2(i,e,t)?"":"Empty":t===mi?n.from&&n.from[1]===mi?"Count it in first":i.lane.some(r=>r.bay===e&&r.kind!=="in"&&r.box===n.carry)?"":i.lane.some(r=>r.bay===e&&r.kind!=="in")?"Wrong box":"No truck":i.S[e][t].length>=i.tiers?"Full":i.boxes[n.carry].from&&n.from&&n.from[1]===mi&&!i.plan.includes(e)?"Not in the plan":""}function f2(i,e,t){if(i.over||wd(i,e,t))return 0;const n=d2(i,e,t);Ad(i,n);const s=i.crane;if(s.bay=e,s.row=t,s.carry===null)if(t===mi){const r=i.lane.findIndex(a=>a.bay===e&&a.kind==="in");s.carry=i.lane[r].box,s.from=[e,mi],i.lane.splice(r,1)}else s.carry=i.S[e][t].pop(),s.from=[e,t],s.dig=!Rd(i,s.carry),s.dig&&(i.stats.rehandles+=1);else{const r=s.carry,a=s.dig;if(s.carry=null,s.dig=!1,a||(i.stats.moves+=1),t===mi){const o=i.lane.findIndex(c=>c.bay===e&&c.box===r),l=i.lane[o];i.lane.splice(o,1),i.stats.served+=1,i.t-l.t>rt.truckPatienceS&&(i.stats.late+=1),i.stats.waitS+=i.t-l.t}else{const o=i.S[e][t],l=o.length?i.boxes[o[o.length-1]]:null,c=i.boxes[r];l&&c.w-l.w>=rt.heavyOnLight&&(i.stats.claims+=1),o.push(r)}}return n}function Ad(i,e){const t=i.t+e;for(;i.next<i.events.length&&i.events[i.next].t<=t;){const s=i.events[i.next++];i.lane.push({kind:s.kind,box:s.box,t:s.t,bay:s.kind==="in"?i.next*3%i.bays:p2(i,s.box)})}const n=[i.crane.carry,...i.lane.map(s=>s.box)].concat(...i.S.map(s=>s.flatMap((r,a)=>a>=rt.reeferRows?r:[])));for(const s of n)s&&i.boxes[s].reefer&&(i.warm[s]=(i.warm[s]||0)+e,i.warm[s]>rt.reeferWarmS&&i.warm[s]-e<=rt.reeferWarmS&&(i.stats.claims+=1));!i.crane.carry&&!i.lane.length&&(i.stats.idleS+=e),i.t=t,i.t>=i.T&&!i.lane.some(s=>s.kind!=="in")&&(i.over=!0),i.t>=i.T+120&&(i.over=!0)}function p2(i,e){const t=Ed(i,e);return t?t[0]:0}function Rd(i,e){return i.lane.some(t=>t.kind!=="in"&&t.box===e)}function sa(i,e,t=!1){const n=i.boxes[e];if(n.hold)return"Hold";const s=n.out-i.t/60;return t?s<=0?"Now":`${Math.round(s)} h`:(rt.bands.find(([a,o])=>s<o)||rt.bands.at(-1))[2]}function m2(i){const e=i.stats,t=Math.max(1,e.served+i.lane.filter(s=>s.kind!=="in").length),n=e.waitS/Math.max(1,e.served);return Math.max(0,Math.min(1,e.served/t*(1-Math.min(.6,n/(rt.truckPatienceS*3)))-e.claims*.12-e.rehandles*.02))}function g2(i){const{r:e,action:t}=i;if(i.page!=="stall")return!1;if(t==="close"||t==="stall"||i.i.pressed("stall"))return i.page="",!0;if(!t)return!0;let n=!1;if((t==="tea"||t==="meal")&&(n=Zt[t](e)),t==="diesel"&&e.needs.fuel<1&&e.money>=ln.diesel&&(e.money-=ln.diesel,e.needs.fuel=Math.min(1,e.needs.fuel+1/Et.tankL),n=!0),t==="sleep"){const s=i.w.place("mess");Mt(i.p,s.x,s.z);const r=Zt.sleep(e);i.h.events.emit("host:resume",{skip:ln.sleepH*60}),r&&"short"in r&&i.punch(),i.page="",n=!0}return Object.hasOwn(Ca,t)&&(n=Zt.buy(e,t)),Object.hasOwn(Ll,t)&&(n=Zt.ticket(e,t)),i.say(n?"Done":"Check your balance or ticket requirements"),i.checkpoint(),!0}function Cd(i,e){const{r:t,w:n,p:s}=i,r=t.job;if(e.kind==="stack"){if(e.p.rail){const[o,l]=n.port.terminals[0].inland;Mt(s,e.x+o*22,e.z+l*22)}const a=h2({seed:r.id,heat:r.heat,tiers:r.twists.includes("full")?rt.tiersFull:rt.tiers,reefer:e.p.reefer||r.twists.includes("reefer"),rail:e.p.rail});t.sim={...a,b:a.plan[0],row:-1,delay:0},s.mode="foot"}if(e.kind==="gate"){const a=n.port.blocks.find(l=>l.id===r.p.block),o=n.port.gates.find(l=>l.term===r.p.term);Mt(s,a.a[0]-a.across[0]*5,a.a[1]-a.across[1]*5,"truck"),s.angle=s.trailer=Math.atan2(o.p[0]-s.x,o.p[1]-s.z),s.cargo=!0}if(e.kind==="drive"){const a=n.place(r.p.term).id,o=e.site,l=i.routes.road[Math.min(a,o)+"-"+Math.max(a,o)]||[];t.sim={route:a<o?l.slice():l.slice().reverse(),at:0}}if(e.kind==="reverse"){const a=n.places[e.site].yard,o=Math.atan2(...a.dir),l=a.a[0]+a.dir[0]*(e.p.slot*10+10)+a.across[0]*6,c=a.a[1]+a.dir[1]*(e.p.slot*10+10)+a.across[1]*6;t.sim={x:l,z:c,a:o},Mt(s,l+a.dir[0]*12,c+a.dir[1]*12,"truck"),s.angle=s.trailer=o,s.cargo=!0}if(e.kind==="cross"){const a=i.sites[e.site].crossing,o=a.p.slice();t.sim={route:o,at:1,trip:0,elapsed:0,water:0,engine:!1},Mt(s,...o[0],"sampan")}}function v2(i,e){const t=i.r.sim;if(t.delay>0){t.delay-=e;return}const n=i.action;if(i.pressed("left")&&(t.row=Math.max(-1,t.row-1)),i.pressed("right")&&(t.row=Math.min(t.rows-1,t.row+1)),i.pressed("up")&&(t.b=(t.b+t.bays-1)%t.bays),i.pressed("down")&&(t.b=(t.b+1)%t.bays),n.startsWith("bay")&&(t.b=+n.slice(3)),n.startsWith("row")&&(t.row=+n.slice(3)),i.pressed("act")||n.startsWith("row")){const s=wd(t,t.b,t.row),r=t.lane.find(a=>a.kind==="wagon");s?i.say(s):r&&t.row===-1&&t.crane.carry&&r.box!==t.crane.carry?i.say("Load the first wagon first"):(t.delay=f2(t,t.b,t.row),i.dirty=!0,i.checkpoint())}t.delay||Ad(t,e),t.over&&(i.tally.moves=t.stats.moves,i.tally.result=m2(t),i.tally.rehandles=t.stats.rehandles,i.next())}function Ld(i,e,t,n){const s=i.p,r=i.i,a=r.axis("moveX"),o=r.axis("moveZ"),l=-Qd(i.r.min,i.r.phase),c=n?pa.engineMps:pa.mps,h=Math.SQRT1_2*c*i.slow/Math.max(1,Math.hypot(a,o)),u=(a+o)*h+l*.35,d=(o-a)*h+l,f=s.x+u*t,p=s.z+d*t;(e.edge(f,s.z,i.level)>2||e.edge(f,s.z,i.level)>e.edge(s.x,s.z,i.level))&&(s.x=f),(e.edge(s.x,p,i.level)>2||e.edge(s.x,p,i.level)>e.edge(s.x,s.z,i.level))&&(s.z=p),s.speed=Math.hypot(u,d),(a||o)&&(s.angle=Math.atan2(a+o,o-a))}function _2(i,e,t){const{p:n}=i;if(i.pressed("boat")){if(n.mode==="sampan"){const r=i.w.places.filter(a=>a.ghat).sort((a,o)=>kn(n,a)-kn(n,o))[0];return Mt(n,...r.road),!0}const s=i.sites.filter(r=>r.crossing).sort((r,a)=>kn(n,r)-kn(n,a))[0];return Mt(n,...s.crossing.p[0],"sampan"),!0}return n.mode!=="sampan"?!1:(i.pressed("second")&&(n.cargo=!n.cargo),Ld(i,e,t,n.cargo),!0)}function M2(i,e,t,n){const{p:s,w:r}=i,a=i.r.sim;if(n.kind==="board"){i.pressed("act")&&i.next();return}if(n.kind==="stack"){v2(i,t*i.slow);return}if(n.kind==="cross"){i.pressed("second")&&(a.engine=!a.engine),Ld(i,e,t,a.engine),a.elapsed+=t;const l=Et.wakeEveryS-a.elapsed%Et.wakeEveryS;if(l<Et.wakeWarnS&&i.say("Lighter wake in "+Math.ceil(l)+" s · Face along the river",1),l>Et.wakeEveryS-t&&Math.abs(Math.sin(s.angle))>.8&&(a.water++,a.water>=3)){Mt(s,...r.places[n.site].road),i.finish(!1);return}const[c,h]=a.route[a.at];if(i.aim={x:c,z:h},i.target=`Crossing ${a.trip+1} / ${n.p.trips}`,i.hint=`${a.engine?"Engine":"Oars"} · ${a.water}/3 wakes`,kn(s,i.aim)<Et.berthM&&(a.at++,a.at>=a.route.length)){if(a.trip++,i.tally.people+=n.p.pax,a.trip>=n.p.trips){Mt(s,...r.places[n.site].road),i.next();return}a.at=1,a.route.reverse(),i.checkpoint()}return}const o=Na(i.r)==="monsoon"&&i.level>.72&&!e.isPort(s.x,s.z)&&e.height(s.x,s.z)<3;if(yd(i.h,r,e,s,i.level,t,o?Et.floodMps/8:i.slow),o?i.hint="Water on the road · Slow":i.hint="W forward · S reverse",n.kind==="gate"){const l=r.port.gates.find(c=>c.term===i.r.job.p.term);i.aim={x:l.p[0],z:l.p[1]},i.target="Stop for gate check",kn(s,i.aim)<Et.boardM&&Math.abs(s.speed)<1&&(i.r.stageProgress+=t,i.hint="Checking pass…",i.r.stageProgress>Et.gateS&&i.next())}if(n.kind==="drive"){const l=a.route;let c=1/0;for(let u=a.at;u<l.length;u++){const d=Math.hypot(l[u][0]-s.x,l[u][1]-s.z);d<c&&(c=d,a.at=u)}const h=l[a.at+1];i.aim=h?{x:h[0],z:h[1]}:n,i.target="Depot road",kn(s,n)<n.radiusM&&i.next()}if(n.kind==="reverse"){i.aim=a,i.target="Reverse into slot "+n.p.slot;const l=kn(s,a);i.hint=`${ic(r,s,a)} m · ${l<Et.reverseM?"Brake now":"Reverse slowly"}`,l<Et.reverseM&&Math.cos(s.trailer-a.a)>.99&&Math.abs(s.speed)<1&&(i.tally.moves++,i.next()),i.pressed("reset")&&Cd(i,n)}}const sc={lash:i=>`Lash at ${i.p.berth}`,haul:i=>`Haul from ${i.p.berth}`,sampan:i=>`Sampan at ${i.stages[0].p.at}`,deliver:i=>`Box to ${i.p.to}`,stack:i=>`Yard crane, block ${i.p.block}`,rail:()=>"Load the Dhaka train",hook:i=>`Crane at ${i.p.berth}`,lighter:i=>`Lighter, ${i.p.cargo}`,turnround:i=>`Turn round ${i.p.ship}`,signal:()=>"Secure the port for a cyclone"},x2={lash:i=>`${i.p.ship}. Open the deck ahead of the crane`,haul:i=>`${i.p.n} boxes to block ${i.p.block}`,sampan:i=>`${i.p.trips} crossings, up to ${i.p.pax} aboard`,deliver:i=>`${i.p.km} km by road. Reverse it in`,stack:()=>"Trailers in, trucks out. Dig as little as you can",rail:i=>`${i.p.wagons} wagons. The train will not wait`,hook:i=>`${i.p.n} moves with ${i.p.rig}`,lighter:i=>`From ${i.p.from}. Home over the bars`,turnround:i=>`In from ${i.p.from}. ${i.p.n} moves, then she sails`,signal:i=>`${i.p.crew} of the dock crew with you`},wl={go:i=>i.p.berth?`Go to ${i.p.berth}`:i.p.block?`Go to block ${i.p.block}`:`Go to ${i.p.at}`,board:i=>({gang:"Meet the lashing gang",crew:"Meet the dock crew",clerk:"Pick up the tally clerk",sareng:"Pick up the sareng"})[i.p.who]||"Meet them",lash:i=>i.p.first?"Open the first bays":"Open the deck",haul:i=>`Under the crane, then block ${i.p.block}`,cross:i=>`Take passengers across · ${i.p.trips} crossings`,gate:()=>"Stop at the gate",drive:i=>`Drive to ${i.p.at}`,reverse:i=>`Back it into slot ${i.p.slot}`,stack:i=>i.p.rail?"Load the wagons in order":"Work the block",hook:i=>`${i.p.n} moves`,transfer:i=>i.p.cut==="bus"?`The port bus to ${i.p.at}`:i.p.cut==="tempo"?`A tempo to ${i.p.at}`:i.p.cut,load:i=>`Load ${i.p.cargo} evenly`,bar:()=>"Over the bars to Patenga",unload:()=>"Tie up at the pontoon",sail:()=>"Let her go on the high water",storm:i=>`Signal ${i.p.signal}. Secure what you can`},y2=["Calm","Fair","Bold"],kn=(i,e)=>Math.hypot(i.x-e.x,i.z-e.z),Qh=()=>({moves:0,people:0,tonnes:0,rehandles:0,result:1});class S2{constructor(e,t,n,s){this.h=e,this.w=t,this.sites=n,this.routes=s}h;w;sites;routes;traffic=new c2;deckHeight=new Map;r=Io({seed:"port",season:"spring"});p=xd();offers=[];page="";note="";till=0;tally=Qh();aim=null;hint="";target="";dirty=!0;selected=0;action="";nav=0;get i(){return this.h.input}get s(){return this.r.job?.stages[this.r.stage]}get level(){return cu(this.h.clock.now(),this.h.clock.tidePhase())}get slow(){return this.r.needs.energy<=0?1-ln.tiredSlow:1}get berth(){return this.w.port.berths.find(e=>e.id===this.r.job?.p.berth)}say(e,t=3){this.note=e,this.till=this.r.min+t,this.dirty=!0}sync(){const{wallet:e,needs:t}=this.h,n=this.r.money-e.money();n>0&&e.add(n,this.note||"Shift"),n<0&&e.spend(-n,this.note||"Port"),t.set(this.r.needs)}checkpoint(){this.sync(),this.dirty=!0,this.h.events.emit("district:ready",{stage:this.r.stage})}command(e){this.action=e,this.dirty=!0}pressed(e){return this.action===e||this.i.pressed(e)}interrupted;alert;signal(e,t){const n=this.r;if(n.job?.type==="signal"){const s=n.job.stages.find(r=>r.kind==="storm");Object.assign(s.p,{signal:e,alert:t}),this.s===s&&t>=4&&(n.sim.alert=4,n.sim.to4=n.sim.t)}else{if(n.job){const{job:s,stage:r,stageProgress:a,jobClockS:o,sim:l,aboard:c,siteId:h}=n;this.interrupted={p:{...this.p},tally:this.tally,job:{job:s,stage:r,stageProgress:a,jobClockS:o,sim:l,aboard:c,siteId:h}},Object.assign(n,{job:null,sim:null,aboard:{},stage:0,stageProgress:0,jobClockS:0})}Mt(this.p,...this.w.place("gate").road),this.p.cargo=!1,n.siteId=this.w.place("gate").id,this.alert=_f(this.sites,n,e,t),this.board()}this.checkpoint()}board(){const e=this.r;e.siteId=Td(this.w,this.p).id,this.offers=this.alert?[this.alert]:Mf(this.sites,e);for(const t of this.offers)if(t.type==="deliver"){const n=this.w.place(t.p.term).id,s=t.stages.find(o=>o.kind==="drive").site,r=this.routes.road[Math.min(n,s)+"-"+Math.max(n,s)];let a=0;for(let o=1;o<r.length;o++)a+=ic(this.w,{x:r[o-1][0],z:r[o-1][1]},{x:r[o][0],z:r[o][1]});t.p.km=(a/1e3).toFixed(1)}this.page="board",this.selected=0,this.dirty=!0}menu(){const e=this.r;if(!g2(this)&&!(this.alert&&this.page==="board"&&!this.pressed("act")&&!this.pressed("enter"))){if(this.pressed("close")){this.page="";return}if(this.page==="board"){if(this.pressed("board")){this.page="",this.dirty=!0;return}if((this.pressed("down")||this.pressed("up"))&&(this.selected=(this.selected+this.offers.length+(this.pressed("down")?1:-1))%this.offers.length,this.dirty=!0),this.pressed("rest")){Zt.reroll(e),this.board();return}for(let t=0;t<this.offers.length;t++)this.pressed(String(t+1))&&(this.selected=t,this.dirty=!0);(this.pressed("act")||this.pressed("enter"))&&(Zt.take(e,this.offers[this.selected]),this.alert=void 0,this.page="",this.tally=Qh(),this.begin())}else this.page==="paid"&&(this.pressed("act")||this.pressed("board"))&&(e.job?this.page="":this.board())}}begin(){const e=this.s,t=this.r,n=t.job,s=this.p,r=this.berth;if(this.aim=null,this.hint="",this.target="",this.note="",e.kind==="go"&&n.type==="rail"&&!e.p.onQuay){const[a,o]=this.w.port.terminals[0].inland;e.x+=a*22,e.z+=o*22,e.p.onQuay=!0}if(e.kind==="go"&&(this.aim=e,this.target=wl.go(e)),Cd(this,e),s2(this),$x(this),e.kind==="lash"&&(t.sim=Yx({seed:n.id,heat:n.heat,gang:t.aboard.gang,rain:n.twists.includes("rain"),night:As(t).night,lamp:!!t.tools.headlamp,gloves:Sc(t,"gloves")}),Object.assign(t.sim,{cursor:0,auto:!1}),s.mode="deck",Object.assign(s,{berth:r.id}),this.onDeck()),e.kind==="haul"){const a=this.pickup();Mt(s,a.x,a.z,"truck"),s.angle=s.trailer=Math.atan2(...r.dir),s.cargo=!1,t.sim={dwell:0},this.haulAim()}this.checkpoint()}pickup(){const e=this.berth;return{x:(e.a[0]+e.b[0])/2-e.out[0]*17,z:(e.a[1]+e.b[1])/2-e.out[1]*17}}drop(){const e=this.w.port.blocks.find(t=>t.id===this.r.job.p.block);return{x:e.a[0]+e.dir[0]*8-e.across[0]*5,z:e.a[1]+e.dir[1]*8-e.across[1]*5}}haulAim(){this.aim=this.p.cargo?this.drop():this.pickup(),this.target=this.p.cargo?"Block "+this.s.p.block:"Quay crane"}next(){Zt.stageDone(this.r)==="done"?this.finish(!0):this.begin()}finish(e,t=!1){const n=this.r,s=n.job,r=sc[s.type](s),a=this.p;if(a.mode==="lighter"&&Mt(a,...this.w.place("banglabazar").road),a.mode==="deck"||a.mode==="hook"){const l=this.pickup();Mt(a,l.x,l.z)}a.mode="foot",a.cargo=!1,a.speed=0,this.aim=null,this.hint="",this.page="paid",this.target="";const o=n.punches;if(e){const{pay:l,score:c,ticket:h,late:u}=Zt.complete(n,this.tally);this.note=`${r} · ${l} taka · +${c} points${u?" · Late, half pay":""}${h?" · Won "+h+" ticket":""}`;try{this.h.storage.setItem("ctg-port.logbook",JSON.stringify(n.logbook))}catch{}this.sync(),this.h.events.emit("job:done",{title:r,pay:l,score:c})}else Zt.fail(n,{harm:t}),this.note=`${r} · Shift stopped${n.punches>o?" · Pass punched":""}`,this.h.events.emit("job:failed",{title:r,pay:0,score:0});if(this.interrupted){const l=this.interrupted;this.interrupted=void 0,Object.assign(n,l.job),Object.assign(a,l.p),this.tally=l.tally,this.hint="",this.aim=null,this.target=""}this.checkpoint(),n.punches>o&&this.punch()}punch(){this.h.events.emit("pass:punched",this.r.punches),this.r.over||this.say("Pass punched · "+this.r.punches+" / 3"),this.r.over&&this.h.events.emit("pass:taken")}onDeck(){const e=this.berth,t=this.r.sim,n=(e.kind==="geared"?15:16.25)+(t.me.i-(t.across-1)/2)*2.5,s=e.kind==="geared"?47.75-t.me.bay*26.5-7.6:42.429-t.me.bay*15.714-7.6;Mt(this.p,(e.a[0]+e.b[0])/2+e.dir[0]*s+e.out[0]*n,(e.a[1]+e.b[1])/2+e.dir[1]*s+e.out[1]*n,"deck")}deck(e){const t=this.r.sim,n=t.me,s=t.across*t.bays;let r=t.cursor;if(this.pressed("left")&&r--,this.pressed("right")&&r++,this.pressed("up")&&(r-=t.across),this.pressed("down")&&(r+=t.across),this.action.startsWith("cell")&&(r=Number(this.action.slice(4))),t.cursor=(r+s)%s,this.pressed("second")&&(t.auto=!t.auto),!n.on){const a=o=>!t.stacks[Math.floor(o/t.across)][o%t.across].open;if(t.auto){const o=t.stacks.flat().findIndex(l=>!l.open);o>=0&&(t.cursor=o)}this.pressed("act")||this.action.startsWith("cell")||t.auto?a(t.cursor)?(bd(t,n,Math.floor(t.cursor/t.across),t.cursor%t.across),this.onDeck()):n.i!==-1&&(n.i=-1,this.onDeck()):this.pressed("clear")&&(n.i=-1,this.onDeck())}if(i2(this),e2(t,e),this.s?.p.first&&t.stats.opened>=t.across){this.tally.moves=t.stats.lifts,this.next();return}t.over&&(this.tally.moves+=t.stats.lifts,this.tally.result*=t2(t),this.next())}transfer(e,t){if(this.r.stageProgress+=e,this.r.stageProgress>=Tn.transferS){const n=this.berth;Mt(this.p,t.x-(n?.out[0]??0)*9,t.z-(n?.out[1]??0)*9),this.next()}}step(e,t){const{r:n,p:s,h:r}=this;n.money=r.wallet.money(),n.min=r.clock.now(),n.phase=r.clock.tidePhase(),Object.assign(n.needs,r.needs.get()),s.px=s.x,s.pz=s.z,(this.action||this.i.pressed("act"))&&(this.dirty=!0);const a=Zt.time(n,e,!!n.job||s.speed>0);a&&(this.say("Dues paid · "+a.paid+" taka"),this.sync(),"short"in a&&(this.say("Dues short · Pass punched"),this.punch(),n.over))||(this.play(e,t),!this.page&&["truck","foot","bike"].includes(s.mode)&&this.traffic.tick(this,t,e),this.action="",this.sync())}play(e,t){const{r:n,p:s,h:r}=this,a=this.s;if(this.pressed("quit")&&n.job){this.finish(!1);return}if(this.alert){this.menu();return}if(this.pressed("chart")){this.page=this.page==="chart"?"":"chart",this.dirty=!0;return}if(this.page){this.menu();return}if(!a&&this.pressed("stall")){this.page="stall",this.dirty=!0;return}if(!Kx(this,e)){if(a?.kind==="hook"){a2(this,e);return}if(a?.kind==="sail"){o2(this,e);return}if(a?.kind==="stack"||a?.kind==="reverse"||a?.kind==="drive"||a?.kind==="gate"||a?.kind==="board"||a?.kind==="cross"){M2(this,t,e,a);return}if(!a&&s.mode==="sampan"&&(this.pressed("board")||this.pressed("act"))&&Mt(s,...this.w.place("sadarghat").road),!(!a&&_2(this,t,e))){if(!a&&(this.pressed("board")||this.pressed("act"))){this.board();return}if(!a||a.kind==="go"){if(!(a&&kn(s,a)<a.radiusM)&&t.edge(s.x,s.z,this.level)>1&&Number(t.road(s.x,s.z)[0])>0){let l=!1;for(let c=2;c<=128&&!l;c+=2)for(let h=0;h<16;h++){const u=s.x+Math.cos(h*Math.PI/8)*c,d=s.z+Math.sin(h*Math.PI/8)*c;if(t.edge(u,d,this.level)<-2){Mt(s,u,d),l=!0;break}}if(l){a?this.finish(!1):this.say("Tide rising · Back on dry ground");return}}this.pressed("bike")&&(s.mode=s.mode==="bike"?"foot":"bike",this.dirty=!0);const o=s.mode==="bike"&&n.tools.bike===2;o&&(n.needs.fuel=Math.max(0,n.needs.fuel-s.speed*e/(Et.tankL*Et.litreM))),Bx(r,this.w,t,s,this.level,e,this.slow*(s.mode==="bike"?o&&!n.needs.fuel?.27:Sc(n,"bike")||1:1)),a&&(this.aim=a,this.target=wl.go(a),kn(s,a)<a.radiusM?(n.siteId=a.site,this.next()):this.pressed("bus")&&(n.job.stages.splice(n.stage,0,{...a,kind:"transfer",p:{...a.p,cut:"bus"}}),this.begin()));return}if(a.kind==="transfer"&&this.transfer(e,a),a.kind==="lash"&&this.deck(e*this.slow),a.kind==="haul"){this.haulAim(),yd(r,this.w,t,s,this.level,e,this.slow);const o=kn(s,this.aim)<Tn.truckPickupM;this.hint=o?"Brake to "+(s.cargo?"unload":"load"):"W / S throttle · A / D steer",o&&Math.abs(s.speed)<1?(this.hint=s.cargo?"Unloading…":"Loading…",n.sim.dwell+=e,n.sim.dwell>Tn.loadS&&(s.cargo=!s.cargo,n.sim.dwell=0,s.cargo||this.tally.moves++,this.haulAim(),this.tally.moves>=a.p.n?this.next():this.checkpoint())):n.sim.dwell=0}}}}}let ra;function b2(i,e){ra??=document.createElement("template"),ra.innerHTML=e;const t=ra.content.children;for(;i.children.length>t.length;)i.lastElementChild.remove();for(let n=t.length-1;n>=0;n--){const s=t[n],r=i.children[n];if(!r)continue;if(r.isEqualNode(s)){s.remove();continue}const a=r.querySelector(".work-list")?.scrollTop,o=r.scrollTop,l=r.scrollLeft;r.replaceWith(s),a&&s.querySelector(".work-list")&&(s.querySelector(".work-list").scrollTop=a),o&&(s.scrollTop=o),l&&(s.scrollLeft=l)}i.append(...ra.content.children)}const fr={name:"High Water",credit:"Map: OpenStreetMap and Overture Maps, ESA WorldCover, EC JRC/Google, Mapzen terrain",meters:[["food","#EA8552"],["fuel",Se.mustard]]},_s={w:39,h:24,d:"M0 0h2v1h-2zM5 0h2v1h-2zM8 0h2v1h-2zM19 0h2v1h-2zM0 1h2v1h-2zM5 1h2v1h-2zM8 1h2v1h-2zM19 1h2v1h-2zM0 2h2v1h-2zM5 2h2v1h-2zM12 2h6v1h-6zM19 2h2v1h-2zM22 2h3v1h-3zM0 3h2v1h-2zM5 3h2v1h-2zM8 3h2v1h-2zM11 3h7v1h-7zM19 3h7v1h-7zM0 4h7v1h-7zM8 4h2v1h-2zM11 4h2v1h-2zM16 4h2v1h-2zM19 4h2v1h-2zM24 4h2v1h-2zM0 5h7v1h-7zM8 5h2v1h-2zM11 5h2v1h-2zM16 5h2v1h-2zM19 5h2v1h-2zM24 5h2v1h-2zM0 6h2v1h-2zM5 6h2v1h-2zM8 6h2v1h-2zM11 6h2v1h-2zM16 6h2v1h-2zM19 6h2v1h-2zM24 6h2v1h-2zM0 7h2v1h-2zM5 7h2v1h-2zM8 7h2v1h-2zM11 7h7v1h-7zM19 7h2v1h-2zM24 7h2v1h-2zM0 8h2v1h-2zM5 8h2v1h-2zM8 8h2v1h-2zM12 8h3v1h-3zM16 8h2v1h-2zM19 8h2v1h-2zM24 8h2v1h-2zM0 9h2v1h-2zM5 9h2v1h-2zM8 9h2v1h-2zM16 9h2v1h-2zM19 9h2v1h-2zM24 9h2v1h-2zM11 10h7v1h-7zM12 11h5v1h-5zM0 14h2v1h-2zM4 14h2v1h-2zM8 14h2v1h-2zM21 14h1v1h-1zM0 15h2v1h-2zM4 15h2v1h-2zM8 15h2v1h-2zM20 15h2v1h-2zM0 16h2v1h-2zM4 16h2v1h-2zM8 16h2v1h-2zM12 16h5v1h-5zM20 16h2v1h-2zM26 16h5v1h-5zM33 16h2v1h-2zM36 16h2v1h-2zM0 17h2v1h-2zM4 17h2v1h-2zM8 17h2v1h-2zM11 17h7v1h-7zM19 17h5v1h-5zM25 17h7v1h-7zM33 17h6v1h-6zM0 18h2v1h-2zM4 18h2v1h-2zM8 18h2v1h-2zM16 18h2v1h-2zM19 18h5v1h-5zM25 18h2v1h-2zM30 18h2v1h-2zM33 18h3v1h-3zM37 18h1v1h-1zM0 19h2v1h-2zM4 19h2v1h-2zM8 19h2v1h-2zM12 19h6v1h-6zM20 19h2v1h-2zM25 19h7v1h-7zM33 19h2v1h-2zM0 20h2v1h-2zM4 20h2v1h-2zM8 20h2v1h-2zM11 20h7v1h-7zM20 20h2v1h-2zM25 20h7v1h-7zM33 20h2v1h-2zM0 21h10v1h-10zM11 21h2v1h-2zM16 21h2v1h-2zM20 21h2v1h-2zM25 21h2v1h-2zM33 21h2v1h-2zM1 22h3v1h-3zM6 22h3v1h-3zM11 22h7v1h-7zM20 22h4v1h-4zM25 22h7v1h-7zM33 22h2v1h-2zM2 23h1v1h-1zM7 23h1v1h-1zM12 23h3v1h-3zM16 23h2v1h-2zM21 23h3v1h-3zM26 23h5v1h-5zM33 23h2v1h-2z"},Pd=["paper","mustard","red","teal","mint"],Id=(i,e)=>Array.isArray(e)?`${e[0]}px ${e[1]}px ${e[0]+(Pd.includes(i)?4:0)}px`:e,Vs=(i,e,t,n,s,r="row g8")=>`<div class="abs p-${e} ${r}" data-name="${i}" style="padding:${Id(e,t)};${n}">${s}</div>`,Al=(i,e,t,n="row g8",s="")=>`<div class="p-${i} ${n}" style="position:relative;padding:${Id(i,e)};${s}">${t}</div>`,T2=(i,e,t="")=>`<div class="p-${i} row g8" style="position:relative;height:38px;padding:${Pd.includes(i)?"0 6px 4px":"0 6px"};${t}">${e}</div>`,yt=(i,e="")=>`<span class="t-title ${e}">${i}</span>`,Ne=(i,e="")=>`<span class="t-body ${e}">${i}</span>`,E2=`<div data-name="Perforation" style="height:2px;overflow:hidden"><svg width="1200" height="2" viewBox="0 0 600 1" style="display:block" shape-rendering="crispEdges"><path fill="${Se.ink}" d="${Array.from({length:120},(i,e)=>`M${e*5} 0h2v1h-2z`).join("")}"/></svg></div>`,w2=(i=7)=>`<svg data-name="Logo" aria-label="${fr.name}" width="${_s.w*i}" height="${_s.h*i+8}" viewBox="0 0 ${_s.w} ${_s.h+8/i}" style="display:block" shape-rendering="crispEdges">${[[1,Se.ink],[.75,Se.red],[0,Se.paper]].map(([e,t])=>`<path transform="translate(0 ${e})" d="${_s.d}" fill="${t}"/>`).join("")}</svg>`,A2=(i,e)=>`<span class="key"><span class="cap">${i}</span><span class="t-body">${e}</span></span>`,R2=(i,e="left:50%;transform:translateX(-50%);bottom:20px")=>Vs("Keys","ink",[0,4],e,i.map(([t,n])=>A2(t,n)).join(""),"row g16"),C2=(i,e)=>Vs("Score","ink",[1,6],"right:24px;top:20px",`<span class="t-head"><span style="opacity:.28">${"0".repeat(Math.max(0,6-String(i).length))}</span>${i}</span><span class="row g4 must">${Us("zap")}${yt("×"+e)}</span>`,"row g12"),L2=(i,e=10)=>`<div class="col" style="gap:2px" data-name="Meters">${i.map((t,n)=>`<span class="row g8" style="color:${t<=.2?Se.red:fr.meters[n][1]}">${Us(fr.meters[n][0])}${Cl(t,fr.meters[n][1],e)}</span>`).join("")}</div>`,P2=i=>`<span class="row" data-name="Throttle" style="align-items:flex-end;gap:2px;height:26px">${Array.from({length:10},(e,t)=>`<i style="width:6px;height:${8+t*2}px;background:${t<Math.round(i/10)?t<5?Se.mint:t<8?Se.mustard:Se.red:"rgba(163,189,181,.22)"}"></i>`).join("")}</span>`,I2=(i="")=>Vs("Chart window","ink","4px","right:24px;bottom:40px;width:148px;height:148px",`<div style="position:relative;width:124px;height:124px;overflow:hidden;background:${Se.teal}">${i}<svg class="abs" data-name="You" style="left:52px;top:50px" width="20" height="24" viewBox="0 0 10 12" shape-rendering="crispEdges"><path d="M4 0h2v2h1v2h1v2h1v2h1v3H7v-1H3v1H0V8h1V6h1V4h1V2h1z" fill="${Se.ink}"/><path d="M4 2h2v2h1v2h1v2h1v1H1V8h1V6h1V4h1z" fill="${Se.red}"/></svg></div>`,""),D2=(i,e=Se.teal,t=10,n=8,s=10)=>Cl(i,e,t,n,s).replace(/rgba\(163,189,181,.22\)/g,"rgba(14,42,46,.14)"),N2=i=>Vs("State","ink",[2,8],"left:24px;bottom:20px",`${L2(i.meters)}<div class="col g6"><span class="row g8" style="align-items:flex-end"><span class="t-head">${i.v}</span><span class="t-body mut" style="line-height:24px">${i.unit}</span></span>${i.gauge?`<span class="row g8" style="color:${i.gauge[2]}">${Us(i.gauge[0])}${i.gauge[3]==="swing"?Ud(i.gauge[1]):Cl(i.gauge[1],i.gauge[2],12)}</span>`:P2(i.speed??0)}${Ne(i.note,i.low?"red":"mut")}</div>`,"row g20"),U2=(i,e,t,n)=>Vs("Job strip","paper",[0,8],"left:50%;top:20px;transform:translateX(-50%)",`<span class="t-head teal">${i}</span><span class="col">${yt(e)}${Ne(t,"mutp")}</span>${n?`<span data-name="Divider" style="width:2px;height:40px;background:${Se.shade}"></span><span class="col" style="align-items:flex-end;gap:5px">${yt(n[0])}${D2(n[1],n[2]||Se.teal,14,6,10)}</span>`:""}`,"row g12"),z2=(i,e,t="")=>`<span class="row sp">${Ne(i,"mutp")}${yt(e,t)}</span>`,Aa=(i,e="")=>`<span class="row g4 ${e}">${Us("coins")}${yt(Number(i).toLocaleString("en-US"))}</span>`,Dd=(i,e=0,t=null,n=4,s=26)=>`<span class="row" data-name="Tide" style="align-items:flex-end;gap:0;height:${s}px;position:relative">${i.map((a,o)=>`<i style="display:block;width:${n}px;height:${Math.max(2,Math.round(a/5*s/2)*2)}px;background:${o===e?Se.mustard:o<e?"rgba(163,189,181,.3)":t!==null&&a<t?"rgba(88,176,208,.45)":Se.sky}"></i>`).join("")}${t!==null?`<span class="abs" data-name="Need" style="left:0;right:0;bottom:${Math.round(t/5*s/2)*2}px;height:2px;border-top:2px dashed ${Se.paper}"></span>`:""}</span>`,k2=(i,e,t,n)=>Vs("Place sign","ink","6px 8px 6px","left:24px;top:20px",`<span class="t-title must">${i}</span>${Ne(e,"mut")}<div class="row g8" style="padding-top:2px"><span style="color:${Se.sky}">${Us("tide")}</span>${Dd(n[0],n[1],n[2])}${Ne(n[3],"mut")}</div>`,"col g4"),Nd=(i,e=0)=>`<span class="row g4" data-name="Gate pass">${[0,1,2].map(t=>`<span style="color:${t<i?Se.red:e?"rgba(14,42,46,.2)":"rgba(163,189,181,.3)"}">${Us(t<i?"close":"pass")}</span>`).join("")}</span>`,Ud=(i,e=15)=>{const t=Math.round((i+1)/2*(e-1)),n=(e-1)/2;return`<span class="row" data-name="Swing" style="gap:2px;align-items:center">${Array.from({length:e},(s,r)=>{const a=Math.abs(r-n),o=a<=1?Se.mint:a<=4?Se.mustard:Se.red;return`<i style="display:block;width:6px;height:${r===t?18:r===n?14:10}px;background:${r===t?o:"rgba(163,189,181,.22)"}"></i>`}).join("")}</span>`},eu={box:[Se.shade,Se.ink],next:[Se.mustard,Se.ink],cold:[Se.sky,Se.ink],in:[Se.mint,Se.ink],hold:[Se.red,Se.paper],dug:["rgba(226,80,47,.25)",Se.ink]},Rl=(i,e="",t=44,n=26)=>i?`<span class="row" data-name="Box ${e}" style="justify-content:center;width:${t}px;height:${n}px;background:${eu[i][0]};color:${eu[i][1]};box-shadow:inset 0 -2px 0 rgba(14,42,46,.25)"><span class="t-body">${e}</span></span>`:`<span data-name="Empty" style="display:block;width:${t}px;height:${n}px;border:2px dotted rgba(14,42,46,.25)"></span>`;function F2(i){const e=i.r.sim,t=["Fore","Mid","Aft"].map((n,s)=>`<div class="row g8 sp">${Ne(n)}
 ${[2*s,2*s+1].map(r=>He("hold"+r,Math.round(e.holds[r])+" t",r===e.zone?"teal":"paper")).join("")}</div>`).join("");return Bi(`${yt(e.cargo+" · "+Math.round(zi(e))+" / "+e.target+" t")}
 ${Ne("Port ← Choose a hold → Starboard","mutp")}${t}
 ${Ne(`List ${ec(e).toFixed(1)}° · Trim ${tc(e).toFixed(1)}° · ${e.stats.claims} spills`)}
 ${Ne("Next grab in "+Math.ceil(e.nextGrab)+" s")}
 <div class="row g6">${He("second","Call grab","mustard")}${ni(i.r).sendCrew?He("crew",e.trim?"Stop trimming":"Send crew to trim"):""}</div>`)}function O2(i){const e=i.r,t=e.sim,n=WM(e.min,t.draft,t.chart,e.phase),s=As(e).night&&!ni(e).nightBar,r=n[t.index];return Bi(`${yt("Draft "+t.draft+" m · Need "+r.needM+" m")}
 ${n.map((a,o)=>z2(a.en+" · "+a.depthM+" m",o<t.index?"Clear":a.open?"Open":"Shut",a.open?"teal":"red")).join("")}
 ${Dd(hu(e.min,e.phase),0,t.draft+Rt.clearanceM-t.chart[t.index].chartM)}
 ${Ne(s?"Wait for sunrise":t.travel>0?"Under way · "+Math.ceil(t.travel)+" s":r.changeInMin?`${r.open?"Closes":"Opens"} in ${r.changeInMin} min`:"Clear all tide")}
 ${t.travel>0?"":(s?"":He("act","Cross "+r.en,"mustard"))+He("second",s?"Wait for dawn":"Wait for tide")}`)}const B2={crane:"Pin crane",stack:"Lower stack",shed:"Shut shed",lines:"Release ship",lighter:"Move lighter upriver"};function H2(i){const e=i.r.sim,t=e.tasks.map((n,s)=>`<button class="row sp t-body work ${s===e.selected?"active":""}" data-key="task${s}"><span>${B2[n.kind]} · ${En.weight[n.kind]}</span><span>${e.mine===n.id?"You ":e.crewId===n.id?"Crew ":""}${n.done>=n.need?"Safe":Wx(e,n)?Math.ceil(n.need-n.done)+" s":n.onlyAfter&&n.onlyAfter>e.t?"In "+Math.ceil(n.onlyAfter-e.t)+" s":"Closed"}</span></button>`).join("");return Bi(`${yt(`Alert ${e.alert} · ${Math.round(wa(e)*100)}% safe`)}
 ${Ne(`${e.alert===3?"Alert 4 in "+Math.ceil(e.to4-e.t)+" s · ":""}Landfall in ${Math.ceil(e.land-e.t)} s`,"red")}
 ${Ne("Secure 75%. Higher numbers count more.")}<div class="work-list col g4">${t}</div>
 <div class="row g6">${He("act",e.trip>0?"Travelling…":"Go to work","mustard")}${ni(i.r).sendCrew?He("crew","Send crew"):""}</div>`)}function V2(i){const e=i.r.sim,t=gd(e);if(!t)return"";const{t:n,swing:s,dx:r,dy:a,ready:o}=t;return Bi(`${yt(e.rig==="gantry"?"Quay gantry":"Ship’s derrick")}
 ${Ne(`${e.stats.moves} / ${e.goal} moves · ${e.stats.knocks} knocks`)}
 ${Ne(e.carry?"Set down on "+(n.kind==="apron"?"apron":"trailer "+n.lane):"Lift the highest box","teal")}
 <div class="row sp">${yt((r<0?"← ":"→ ")+Math.abs(r).toFixed(2)+" m")}${yt("↓ "+Math.max(0,a).toFixed(1)+" m")}</div>
 <div class="row sp">${Ne("Swing "+s.toFixed(2)+" m")}${Ud(Math.max(-1,Math.min(1,s/1.5)))}</div>
 ${Ne(e.warn?"Gust from the river":o?"Ready · Press Space":"Slow down for the last metre",e.warn?"red":"mutp")}
 <div class="row g6">${He("act",e.carry?"Release":"Lock","mustard")}${He("second",e.precise?"Normal":"Fine speed")}</div>
 ${Ne("A/D trolley · W/S hoist · Shift fine speed")}`)}function G2(i){return Bi(yt(i.r.job.p.ship)+Ne("High water "+Ra(i.r.sim.due))+(i.r.sim.underway?Ne("Tugs clear · Pilot aboard"):He("act","Wait for high water","mustard")))}function W2(i){const e=i.r.sim,t=e.b,n=e.crane,s=e.boxes[n.carry],r=ni(i.r).hours,a=e.S.map((d,f)=>He("bay"+f,String(f+1),t===f?"teal":"paper")).join(""),o=e.S[t].map((d,f)=>{const p=Array.from({length:e.tiers},(_,m)=>{const g=d[m],M=e.boxes[g];return M?Rl(M.hold?"hold":Rd(e,g)?"next":M.reefer?"cold":"box",M.hold?"Hold":r?String(sa(e,g,!0)):String(sa(e,g)).split(" ")[0].slice(0,3),44,26):Rl("","",44,26)});return`<button data-key="row${f}" class="col g4 cell ${e.row===f?"selected":""}">${p.reverse().join("")}${Ne((f<rt.reeferRows?"⚡":"")+(f+1))}</button>`}).join(""),l=e.lane[0],c=l&&Ed(e,l.box),h=l?`${l.kind==="in"?"Arrival":l.kind==="wagon"?"Wagon":"Truck"} · ${l.box} · Bay ${l.bay+1}${c&&c[1]>=0?", row "+(c[1]+1):""}`:"Next trailer in "+Math.ceil((e.events[e.next]?.t??e.T)-e.t)+" s",u=e.boxes[e.S[t][e.row]?.at(-1)];return Bi(`<div class="row sp">${yt("Bay "+(t+1))}${Ne(Math.max(0,Math.ceil(e.T-e.t))+" s · "+e.stats.moves+" moves · "+e.stats.rehandles+" digs")}</div>
 <div class="row g4">${a}</div>
 <div class="row g4">${o}</div>
 ${Ne(h)}${Ne(`Quay boxes → bay ${e.plan[0]+1} · Power in rows 1–2`,"mutp")}
 ${Ne(s?`Carrying ${s.id} · weight ${s.w} · ${sa(e,s.id,r)}`:u?`${u.id} · weight ${u.w} · ${sa(e,u.id,r)}`:"Light under heavy causes damage")}
 <div class="row g6">${He("row-1","Truck lane",e.row===-1?"teal":"paper")}${He("act",e.delay>0?Math.ceil(e.delay)+" s":s?"Set down":"Lift","mustard")}</div>`)}function $2(i){const e=i.r,t=e.needs,n=Object.entries(Ca).map(([r,a])=>{const o=e.tools[r];return`<div class="row sp g12">${Ne(a.en)}${a.price[o]?He(r,"Tk "+a.price[o]):Ne("Owned","mut")}</div>`}).join(""),s=Object.entries(Ll).filter(([r])=>r!=="trailer").map(([r,a])=>`<div class="row sp g12">${Ne(a.en+" · "+("minJobs"in a?a.minJobs:0)+" jobs")}${e.tickets.includes(r)?Ne("Owned"):He(r,"Tk "+a.price)}</div>`).join("");return`<div class="board col g8"><div class="row sp">${yt("Gate 1 · Tea stall")}${Aa(e.money)}</div>
 ${Ne(`Energy ${Math.round(t.energy*100)}% · Fuel ${Math.round(t.fuel*100)}%`)}
 <div class="row g4">${He("tea","Tea "+ln.tea,"mustard")}${He("meal","Paratha "+ln.meal)}${He("diesel","Diesel "+ln.diesel)}</div>
 ${yt("Tools and tickets","must")}${n}${s}
 ${Ne(`Mess and home · Day ${e.dues.next} at 20:00 · Tk ${fu(e)}`)}${i.till>e.min?Ne(i.note,"mint"):""}
 ${He("sleep","Sleep at Maizpara · 6 h")}${He("close","Back")}</div>`}function X2(i){const e=innerWidth,t=innerHeight,n=Math.min(e/9216,t/10240),s=e/2-4608*n,r=t/2-5120*n,a=(l,c,h,u)=>`<span class="abs t-body" style="left:${s+l*n}px;top:${r+c*n}px;background:${u};color:var(--ink);padding:0 4px">${h}</span>`,o=i.r.sim?.route;return`<div class="chart"><img alt="Port and river chart" class="abs px" style="left:${s}px;top:${r}px;width:${9216*n}px;height:${10240*n}px" src="${i.h.assets.url("ctg-port/ui/chart_2x.png")}">
 ${i.w.places.map((l,c)=>a(l.x,l.z,String(c+1),Se.paper)).join("")}
 ${o?$d(o.map(([l,c])=>[s+l*n,r+c*n]),4,Se.mustard,e,t):""}
 ${i.aim?a(i.aim.x,i.aim.z,"Goal",Se.mint):""}${a(i.p.x,i.p.z,"You",Se.mustard)}
 <div class="legend col g4">${yt("Karnaphuli")}${He("close","Back to port")}${i.w.places.map((l,c)=>Ne(`${c+1}  ${l.en}`)).join("")}</div></div>`}const Ra=i=>{const e=Qn(i);return String(e.hour).padStart(2,"0")+":"+String(e.minute).padStart(2,"0")},He=(i,e,t="paper")=>`<button data-key="${i}" class="btn p-${t}">${e}</button>`,q2={lash:"lasher",haul:"prime_mover",sampan:"sampan",deliver:"trailer_40",stack:"yard_crane",rail:"flat_wagon",hook:"quay_crane",turnround:"feeder",lighter:"lighter",signal:"signal_mast"},Bi=(i,e="paper")=>`<section class="side">${Al(e,[8,10],i,"col g8")}</section>`;function zd(i,e){const t=Qn(e).day-Qn(i).day;return Ra(e)+(t?" +"+t+"d":"")}function Z2(i){const{r:e,h:t}=i,n=i.offers.map((s,r)=>`<button class="offer row g12 p-${r===i.selected?"pick":"line"}" data-key="${r+1}"><span class="t-head teal">${r+1}</span>
 <img alt="" class="px" src="${t.assets.url("ctg-port/ui/c_"+q2[s.type]+".png")}">
 <span class="col g4">${yt(sc[s.type](s))}${Ne(x2[s.type](s),"mutp")}
 <span class="row g12">${Aa(s.pay)}${Ne(Math.ceil(s.expectedS/60)+" min · "+(s.tryout?"Try-out":y2[s.slot])+(s.highWater?" · Sails "+zd(e.min,s.highWater.min):""),"mutp")}</span></span></button>`).join("");return`<div class="board offers col g12"><div class="row sp"><h2 class="t-big">Jobs</h2>${Nd(e.punches)}${Aa(e.money)}</div>${n}
 <div class="row g8">${He("act","Take job "+(i.selected+1),"mustard")}${i.alert?"":He("rest","Other offers")+He("close","Leave")}</div>${Ne(i.alert?"Cyclone signal · All other work is on hold.":"The sardar posts new jobs after each shift. Ships sail at high water.","mut")}</div>`}function K2(i){const e=i.r.sim,t=e.stacks.map((s,r)=>`<div class="row g4">${Ne(r+1)}${s.map((a,o)=>{const l=r*e.across+o;return`<button class="cell ${l===e.cursor?"selected":""}" data-key="cell${l}">${Rl(a.open?"in":"box",a.open?"✓":String(a.rods+a.locks),34,28)}</button>`}).join("")}</div>`).join(""),n=e.stacks.flat()[e.cursor];return Bi(`${yt("Deck · "+e.stats.opened+" of "+e.bays*e.across+" open")}${t}
 ${Ne(`${n.rods} rods · ${n.locks} locks · ${e.stats.lifts} lifted`)}
 ${Ne(e.me.on?`Working · ${Math.ceil(e.me.busy)} s`:e.danger?`Box overhead in ${Math.ceil(Fn.dangerWarnS-e.danger)} s`:"Tap a stack to open it. Step clear for the lift.",e.danger?"red":"mutp")}
 <div class="row g4">${He("act","Open","mustard")}${He("clear","Step clear")}${He("second",e.auto?"Stop auto":"Auto")}</div>${ni(i.r).sendGang?He("crew",e.sent?"Recall the gang":"Send the gang"):""}`)}function Y2(i){const{r:e,h:t,w:n,p:s,s:r}=i,a=e.min,o=t.needs.get(),l=r&&["lash","haul","hook","stack","sail","cross","load"].includes(r.kind)?n.places[r.site]:Td(n,s),c=e.job,h=k2(l.en,`${Na(e)} · Day ${Qn(a).day} · ${Ra(a)}`,"",[hu(a,e.phase),0,null,c?.highWater?"Sails "+zd(e.min,c.highWater.min):"High "+Ra(La(a,e.phase).min)]);if(i.page==="stall")return h+$2(i);if(i.page==="chart")return X2(i);if(i.page==="board")return h+Z2(i);if(i.page==="paid")return h+Bi(`${yt("Tally slip")}${E2}${Ne(i.note)}${Aa(e.money)}${Nd(e.punches,1)}${c?He("close","Resume shift","mustard"):He("board","Next shift","mustard")+He("close","Walk away")}`);const u=`<img alt="" class="abs px" width="2304" height="2560" src="${t.assets.url("ctg-port/ui/chart_2x.png")}" style="left:${Math.round(62-s.x/4)}px;top:${Math.round(62-s.z/4)}px">${i.aim?`<i class="abs goal-dot" style="left:${Math.min(116,Math.max(2,58+(i.aim.x-s.x)/4))}px;top:${Math.min(116,Math.max(2,58+(i.aim.z-s.z)/4))}px"></i>`:""}`;let d="",f="",p="",_="";const m=i.aim;if(m){const w=m.x-s.x,T=m.z-s.z,b=["→","↘","↓","↙","←","↖","↑","↗"][(Math.round(Math.atan2(w+T,w-T)*4/Math.PI)+8)%8],v=ic(n,s,m);_=`${b} ${i.target} · ${v>999?(v/1e3).toFixed(1)+" km":v+" m"}`}if(r&&c){const w=_||wl[r.kind](r),T=r.kind==="haul"?[i.tally.moves+" / "+r.p.n,i.tally.moves/r.p.n]:r.kind==="transfer"?[Math.ceil(Tn.transferS-e.stageProgress)+" s",e.stageProgress/Tn.transferS]:null;f=U2(e.jobIndex+1,sc[c.type](c),w,T),r.kind==="lash"&&(d=K2(i)),r.kind==="hook"&&(d=V2(i)),r.kind==="sail"&&(d=G2(i)),r.kind==="load"&&(d=F2(i)),r.kind==="bar"&&(d=O2(i)),r.kind==="unload"&&(p=He("act","Tie up and unload","mustard")),r.kind==="storm"&&(d=H2(i)),r.kind==="stack"&&(d=W2(i)),r.kind==="board"&&(p=He("act","Meet them","mustard")),r.kind==="cross"&&(p=He("second",e.sim.engine?"Row":"Engine")),r.kind==="reverse"&&(p=He("reset","Line up again")),r.kind==="go"&&(p=He("bus","Port bus · 8 s"))}r||(p=He("board","J · Jobs","mustard")+He("stall","T · Stall")+He("boat",s.mode==="sampan"?"Ashore":"Sampan")),!r&&s.mode==="sampan"&&(p+=He("second",s.cargo?"Row":"Engine")),(!r&&s.mode!=="sampan"||r?.kind==="go")&&(p+=He("bike",s.mode==="bike"?"B · Walk":"B · Bicycle")),d&&r&&["stack","load","bar","storm"].includes(r.kind)&&(d=d.replace('class="side"','class="side tall"'));const g=s.mode==="hook"?"Crane":s.mode==="lighter"?"Lighter":s.mode==="sampan"?"Sampan":s.mode==="truck"?s.cargo?"Laden":"Empty":s.mode==="bike"?"Bicycle":s.mode==="deck"?"On deck":"On foot",M=N2({meters:[o.energy,o.fuel],speed:Math.abs(s.speed)*9,v:Math.round(Math.abs(s.speed)*3.6),unit:"km/h",note:i.hint||g});return h+C2(e.score,e.streak)+M+I2(u).replace('data-name="Chart window"','data-name="Chart window" data-key="chart"')+f+d+`<div class="pause">${He("chart","Map")} ${He("pause","Pause")}</div><div class="actions row g8">${p}</div>`+(i.till>e.min&&i.note?`<div class="toast">${T2("ink",Ne(i.note))}</div>`:"")+R2(s.mode==="hook"?[["A D","Trolley"],["W S","Hoist"],["Space","Lock"]]:s.mode==="deck"?[["Arrows","Select"],["Space","Open"],["F","Auto"]]:s.mode==="truck"?[["W S","Drive"],["A D","Steer"]]:[["WASD","Move"],["Shift","Faster"]])}class j2{id="ctg-port";name={en:"Chittagong Port",bn:"চট্টগ্রাম বন্দর"};bounds={west:91.68,east:91.948,north:22.413,south:22.136};doors=Xd;stopSignal;host;world;view;game;get p(){return this.game.p}dirty=!0;next=0;get level(){return cu(this.host.clock.now(),this.host.clock.tidePhase())}async load(e){this.host=e,this.world=await Yd(e.assets),this.view=new Ox(e,this.world);const t=await fetch(e.assets.url("ctg-port/world/routes.json")).then(n=>n.json());this.game=new S2(e,this.world,nf(this.world.places,this.world.port,t),t),this.game.deckHeight=this.view.deckHeight,this.stopSignal=e.events.on("storm:signal",n=>{const s=n;s?.signal>=3&&s.signal<=10&&s.alert>=1&&s.alert<=4&&this.game.signal(s.signal,s.alert)}),e.uiRoot.onclick=n=>{const s=n.target.closest("[data-key]")?.dataset.key;s&&this.game.command(s)},await this.view.start(this.p,this.level),e.events.emit("district:ready")}contains(e){const[t,n]=this.world.geo.toGame(e.lon,e.lat);return t>=0&&n>=0&&t<=9216&&n<=10240}enter(e,t){if(t!=="start"){const[n,s]=this.world.geo.toGame(e.lon,e.lat);this.atExit=!0,Mt(this.p,n,s,this.p.mode),this.view.rebuild(this.p,this.level,50)}this.dirty=!0}step(e){if(!(this.view.busy&&Math.hypot(this.p.x-this.view.centre.x,this.p.z-this.view.centre.z)>80)){if(this.game.step(e,this.view.region),this.atExit)this.doors.every(t=>Math.hypot(t.game[0]-this.p.x,t.game[1]-this.p.z)>20)&&(this.atExit=!1);else for(const t of this.doors)if(Math.hypot(t.game[0]-this.p.x,t.game[1]-this.p.z)<12){this.atExit=!0,this.host.events.emit("district:leave",{door:t,at:this.leave()});break}}}render(e){const t=this.host,n=t.clock.now();if(n>=this.next||this.dirty||this.game.dirty){this.dirty=!1,this.game.dirty=!1,this.next=n+Tn.hudS;const s=Y2(this.game);s!==this.previous&&(this.previous=s,b2(t.uiRoot,s))}return this.view.update(this.game),this.view.draw(this.p,e,n,this.level)}leave(){const[e,t]=this.world.geo.toLonLat(this.p.x,this.p.z);return{lon:e,lat:t}}atExit=!1;previous="";save(){return{safePose:this.leave(),player:{...this.p},run:this.game.r,tally:this.game.tally,alert:this.game.alert,interrupted:this.game.interrupted}}restore(e){const t=e;this.game.r=t.run,t.run.job?.type==="deliver"&&!t.run.job.p.term&&(t.run.job.p.term=this.world.port.blocks.find(n=>n.id===t.run.job.p.block)?.term),this.game.page="",this.game.action="",this.game.note="",this.game.aim=null,this.game.hint="",Object.assign(this.p,xd(),t.player??{who:t.run.who==="woman"?"docker_woman":"docker"}),this.game.tally=t.tally??{moves:0,people:0,tonnes:0,rehandles:0,result:1},this.game.alert=t.alert,this.game.interrupted=t.interrupted,t.alert&&this.game.board(),this.game.dirty=!0,this.game.till=0,this.game.target="",this.game.traffic.cars.length=0,this.game.traffic.centre.x=-1e3,this.atExit=!1,this.view.dress(this.p),this.dirty=!0}dispose(){this.stopSignal?.(),this.host.uiRoot.onclick=null,this.view.dispose(),this.host.uiRoot.replaceChildren()}}const J2="modulepreload",Q2=function(i,e){return new URL(i,e).href},tu={},ey=function(e,t,n){let s=Promise.resolve();if(t&&t.length>0){let c=function(h){return Promise.all(h.map(u=>Promise.resolve(u).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};const a=document.getElementsByTagName("link"),o=document.querySelector("meta[property=csp-nonce]"),l=o?.nonce||o?.getAttribute("nonce");s=c(t.map(h=>{if(h=Q2(h,n),h in tu)return;tu[h]=!0;const u=h.endsWith(".css"),d=u?'[rel="stylesheet"]':"";if(n)for(let p=a.length-1;p>=0;p--){const _=a[p];if(_.href===h&&(!u||_.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${h}"]${d}`))return;const f=document.createElement("link");if(f.rel=u?"stylesheet":J2,u||(f.as="script"),f.crossOrigin="",f.href=h,l&&f.setAttribute("nonce",l),document.head.appendChild(f),u)return new Promise((p,_)=>{f.addEventListener("load",p),f.addEventListener("error",()=>_(new Error(`Unable to preload CSS for ${h}`)))})}))}function r(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return s.then(a=>{for(const o of a||[])o.status==="rejected"&&r(o.reason);return e().catch(r)})},nu=[{bpm:78,roots:[0,5,0,7,9,5,7,0],tune:[0,2,4,7,9,12,14,16],type:"triangle"},{bpm:62,roots:[0,-2,3,5,0,-5,-2,0],tune:[0,3,5,7,10,12,15,17],type:"sine"},{bpm:98,roots:[0,0,-2,0,5,3,1,0],tune:[0,1,3,5,7,8,10,12],type:"triangle"},{bpm:92,roots:[0,3,5,7,0,8,5,7],tune:[0,2,3,5,7,10,12,14],type:"triangle"}];class ty{constructor(e,t,n){this.h=e,this.port=t,this.menus=n;const s=()=>{if(!(!window.AudioContext||this.busy)){if(this.fx){this.fx.audioContext.state==="suspended"&&this.fx.audioContext.resume();return}this.busy=!0,ey(async()=>{const{ZZFX:r}=await import("./ZzFX-DvT_LnDZ.js");return{ZZFX:r}},[],import.meta.url).then(({ZZFX:r})=>{this.fx=r;const a=r.audioContext;for(const o of nu){const l=a.createGain();l.gain.value=0,l.connect(a.destination),this.buses.push(l)}this.busy=!1,a.resume()}).catch(()=>{this.busy=!1})}};addEventListener("pointerdown",s),addEventListener("keydown",r=>{s(),r.code==="KeyF"&&this.horn()}),e.events.on("job:done",()=>this.horn()),e.events.on("pass:punched",()=>this.horn()),document.addEventListener("visibilitychange",()=>{document.hidden&&this.fx?.audioContext.suspend()}),setInterval(()=>this.tick(),100)}h;port;menus;fx;buses=[];step=0;at=0;track=-1;last="";engine=0;rain=0;busy=!1;horn(){this.menus.prefs.sound&&(this.fx?.play(.28,0,136,.06,.36,.32,1,1.4),this.fx?.play(.17,0,204,.06,.42,.35,1,1.4))}note(e,t,n,s,r){const a=this.fx.audioContext,o=a.createOscillator(),l=a.createGain();o.type=r,o.frequency.value=146.83*2**(t/12),l.gain.setValueAtTime(0,e),l.gain.linearRampToValueAtTime(s,e+.024),l.gain.exponentialRampToValueAtTime(1e-5,e+n),o.connect(l).connect(this.buses[this.track]),o.start(e),o.stop(e+n+.01)}tick(){if(!this.fx)return;const{prefs:e,mode:t}=this.menus,n=this.fx.audioContext,s=n.currentTime,{run:r,player:a}=this.port.save(),o=r.job,l=o?.type==="signal",c=!e.music||t?-1:l?2:o?.big?3:As(r).night?1:0;if(this.track!==c&&(this.track=c,this.step=0,this.at=s+.02,this.buses.forEach((d,f)=>d.gain.setTargetAtTime(f===c?.55:0,s,.55))),c>=0){const d=nu[c],f=30/d.bpm;for(;this.at<s+.22;){const p=this.step++,_=Math.floor(p/8),m=p%8,g=d.roots[_%8],M=Math.floor(_/8)%8;m||(this.note(this.at,g-12,f*10,.075,"sine"),this.note(this.at,g+7,f*8,.026,"sine")),(m===4||c===2&&!(m%2))&&this.note(this.at,g,f*3,.036,"triangle"),(m+_+M)%3!==0&&m!==7&&(c!==1||m%2===0)&&this.note(this.at,12+d.tune[(_*5+m*3+M)%8],f*4,.029,d.type),this.at+=f}}if(t||!e.sound)return;const h=r.sim?.stats?.opened??r.sim?.stats?.moves??r.sim?.grabs??0,u=`${a.cargo}.${r.stage}.${h}`;this.last&&u!==this.last&&this.fx.play(.42,.08,956,.001,.01,.18,3,1,-9,0,420,.04,0,.4),this.last=u,(a.mode==="truck"||a.mode==="sampan"&&(r.sim?.engine||a.cargo))&&s>this.engine&&(this.fx.play(.13,.02,56+Math.abs(a.speed)*4,.01,.055,.075,1,1.7,-.3,0,0,0,0,.22),this.engine=s+.09),(l||o?.twists.includes("rain")||Na(r)==="monsoon"&&Math.floor(r.min/73)%3!==2)&&s>this.rain&&(this.fx.play(.05,.2,660,.16,.3,.43,4,1,0,0,0,0,0,1),this.fx.play(.035,.6,1100,0,.003,.1,2,1,-30,0,0,0,0,.7),this.rain=s+.42)}}const ny=()=>({sound:!0,music:!0,reduce:matchMedia("(prefers-reduced-motion:reduce)").matches,clear:!1,safe:!1,keys:{}});function Lo(i,e){document.body.classList.toggle("clear-type",i.clear),document.body.classList.toggle("safe",i.safe),document.body.classList.toggle("reduced",i.reduce),Object.assign(e.keys,i.keys)}function iy(i,e){const t={sound:"Port sounds",music:"Music",reduce:"Reduced motion",clear:"Clear type",safe:"Colour-safe warnings"},n=["up","left","down","right","act","second","crew","chart","fast","bike","board","stall"];return`<div class="options">${Object.entries(t).map(([s,r])=>`<label class="row g6"><input type="checkbox" data-pref="${s}" ${i[s]?"checked":""}> ${r}</label>`).join("")}</div>${yt("Keys")}
 ${Ne("Choose an action, then press a key. Esc cancels.","mut")}
 <div class="options keys">${n.map(s=>`<button class="p-paper btn" data-bind="${s}">${s} · ${(i.keys&&Object.keys(i.keys).find(r=>i.keys[r]===s)||Object.keys(e.keys).find(r=>e.keys[r]===s)||"—").replace("Key","")}</button>`).join("")}</div>`}async function sy(i,e){const t=document.createElement("canvas");t.width=1200,t.height=630;const n=t.getContext("2d"),s=new Image;s.src=i.assets.url("ctg-port/ui/bg_title.jpg"),await Promise.all([s.decode(),document.fonts.ready]),n.drawImage(s,0,0,1200,675),n.fillStyle=Se.ink,n.fillRect(0,0,488,630),n.save(),n.translate(48,56),n.scale(8,8),n.fillStyle=Se.paper,n.fill(new Path2D(_s.d)),n.restore(),n.font="27px 'ctg-Jersey 15'",n.fillText("Chittagong Port · Bangladesh",48,295),n.font="74.667px 'ctg-Jersey 10'",n.fillStyle=Se.mustard,n.fillText(Number(e.score).toLocaleString("en-US"),48,385),n.font="37.333px 'ctg-Jersey 10'",n.fillStyle=Se.paper,n.fillText(`${e.jobs} shifts · ${e.ships} ships`,48,439),n.fillText(`${e.moves} moves · ${e.people} passengers`,48,480),n.font="27px 'ctg-Jersey 15'",n.fillStyle=Se.mint,n.fillText(`Day ${e.days} · ${e.seed}`,48,561,390),n.textAlign="right",n.font="18.667px 'ctg-Jersey 10'",n.globalAlpha=.8,n.strokeStyle=Se.ink,n.lineWidth=3,n.strokeText("tanziro.com",1176,614),n.fillStyle=Se.paper,n.fillText("tanziro.com",1176,614);const r=document.createElement("a");r.href=t.toDataURL("image/png"),r.download="high-water.png",r.click()}const ry=`# Credits and licences\r
\r
High Water is a browser game by Tanzir Rahman.\r
\r
**Title screen:** Map: OpenStreetMap and Overture Maps, ESA WorldCover, EC JRC/Google, Mapzen terrain\r
\r
## Map data\r
\r
- Roads, rail, water and land use: © OpenStreetMap contributors, through Overture Maps, available under the Open Database License (ODbL). https://www.openstreetmap.org/copyright\r
- Overture Maps Foundation, release 2026-12-16.0, transportation and base themes (segment, water, land, land_use, infrastructure), ODbL. https://overturemaps.org\r
- Land cover: © ESA WorldCover project 2021 / Contains modified Copernicus Sentinel data (2021) processed by ESA WorldCover consortium, CC BY 4.0\r
- Surface water: Source: EC JRC/Google, Global Surface Water, used for the low and high tide lines\r
- Terrain: Mapzen terrain tiles, which include data from SRTM and other public sources. Attribution as listed at https://github.com/tilezen/joerd/blob/master/docs/attribution.md\r
\r
The baked world in \`public/ctg-port/world\` is a derived database of OpenStreetMap and Overture data, so it stays under ODbL: keep the credit line, and if anyone asks for the data, the files are already open in the repo.\r
\r
## Port layout\r
\r
The berths, yard blocks and sheds follow the real quay line. Their layout is for gameplay only. Ship names are invented.\r
\r
## Type, icons, code\r
\r
- Type: Jersey 10 and Jersey 15 by Sarah Cadigan-Fried, Anek Bangla by Ek Type, under the SIL Open Font License\r
- Icons: pixelarticons by Gerrit Halfmann, MIT. box, tide, pass, tea, radio and ticket drawn for this game\r
- Three.js, MIT\r
- Models: made for this game and the Bangladesh kit with Blender 5.3 (\`bpy\`)\r
\r
## Music and sounds\r
\r
Four original arrangements for daylight, night, a large shift and the cyclone are played live in the browser. The crane horn, metal lock, sampan engine and rain on steel use original synthesis parameters with ZzFX by Frank Force, MIT. https://github.com/KilledByAPixel/ZzFX\r
\r
Source and data https://github.com/tanzir71/chittagong\r
`,Dn={a:"ctg-port.run.a",b:"ctg-port.run.b",runs:"ctg-port.runs",set:gi.key+".settings"},Po=gi.key+"1.",iu={},su=(i,e)=>{const t=JSON.stringify(i);return JSON.stringify({v:gi.version,n:e,sum:Ms(t),body:t})};function ru(i){try{const e=JSON.parse(i);if(Ms(e.body)!==e.sum||e.v>gi.version)return null;let t=JSON.parse(e.body);for(let n=e.v;n<gi.version;n++)t=iu[n]?iu[n](t):t;return{n:e.n,data:t}}catch{return null}}const ay=i=>btoa(Array.from(new TextEncoder().encode(i),e=>String.fromCharCode(e)).join("")),oy=i=>new TextDecoder().decode(Uint8Array.from(atob(i),e=>e.charCodeAt(0)));function ly(i){let e=i,t=!0;const n=new Map;try{e=e||globalThis.localStorage,e.setItem(gi.key+".probe","1"),e.removeItem(gi.key+".probe")}catch{t=!1,e={getItem:l=>n.get(l)??null,setItem:(l,c)=>n.set(l,c),removeItem:l=>n.delete(l)}}const s=l=>{try{const c=e.getItem(l);return c?ru(c):null}catch{return null}},r=(l,c,h=0)=>{try{return e.setItem(l,su(c,h)),!0}catch{return!1}},a=()=>[["a",s(Dn.a)],["b",s(Dn.b)]].filter(l=>l[1]).sort((l,c)=>c[1].n-l[1].n),o={get persistent(){return t},saveRun(l){const[c]=a(),h=(c?c[1].n:0)+1,u=c&&c[0]==="a"?Dn.b:Dn.a;if(r(u,l,h))return!0;const d=o.runs();return r(Dn.runs,d.slice(0,Math.ceil(d.length/2))),r(u,l,h)},loadRun(){const[l]=a();return l&&!l[1].data.over?l[1].data:null},clearRun(){for(const l of[Dn.a,Dn.b])try{e.removeItem(l)}catch{}},runs(){const l=s(Dn.runs);return l&&Array.isArray(l.data)?l.data:[]},addRun(l){const c=[...o.runs().filter(h=>h.id!==l.id),l].sort((h,u)=>u.score-h.score||u.when-h.when).slice(0,gi.keepRuns);return r(Dn.runs,c),c.findIndex(h=>h.id===l.id)+1},settings(){return s(Dn.set)?.data||{}},saveSettings(l){return r(Dn.set,l)},exportAll(){return Po+ay(su({run:o.loadRun(),runs:o.runs(),settings:o.settings()},0))},importAll(l,c=!1){const h=String(l).trim();if(!h.startsWith(Po))return{ok:!1,added:0};let u;try{u=ru(oy(h.slice(Po.length)))}catch{u=null}if(!u)return{ok:!1,added:0};const d=o.runs().length;for(const f of u.data.runs||[])f&&f.id&&Number.isFinite(f.score)&&o.addRun(f);return c&&u.data.run&&o.saveRun(u.data.run),{ok:!0,added:o.runs().length-d,hasRun:!!u.data.run}}};return o}const zt=(i,e,t="paper")=>`<button class="btn p-${t}" data-menu="${i}">${e}</button>`,Yi=i=>String(i??"").replace(/[^a-z0-9 ._-]/gi,"").slice(0,40);function cy(i,e){const t=document.createElement("a");t.download=i,t.href=URL.createObjectURL(new Blob([e],{type:"text/plain"})),t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),1e3)}class hy{constructor(e,t,n,s){this.h=e,this.port=t,this.state=n,this.input=s,this.saves=ly(e.storage),this.saves.persistent||(this.warning="Can’t save on this device. You can still play."),Object.assign(this.prefs,this.saves.settings()),Lo(this.prefs,s),s.rebind=(r,a)=>{r!=="Escape"&&(this.prefs.keys[r]=a,this.saves.saveSettings(this.prefs),Lo(this.prefs,s)),this.show("settings")},this.root.onclick=r=>{const a=r.target.closest("[data-bind]");if(a){this.input.binding=a.dataset.bind,a.textContent="Press a key";return}const o=r.target.closest("[data-menu]")?.dataset.menu;o&&this.choose(o)},this.root.onchange=async r=>{const a=r.target;if(a.dataset.pref){Object.assign(this.prefs,{[a.dataset.pref]:a.checked}),this.saves.saveSettings(this.prefs),Lo(this.prefs,s);return}const o=r.target.files?.[0];if(o){this.warning="Could not read this save.";try{if(o.size<1e6){const l=this.saves.importAll(await o.text());l.ok&&(this.warning=`Added ${l.added} past runs.`)}}catch{}this.show("past")}},e.events.on("district:ready",()=>this.save()),e.events.on("pass:taken",()=>{this.active&&(this.result=xf(t.save().run,Date.now()),this.saves.addRun(this.result),this.saves.clearRun(),this.active=!1,this.show("ended"))}),e.events.on("host:resume",r=>{r?.skip&&(this.state.min+=r.skip)}),addEventListener("pagehide",()=>this.save()),document.addEventListener("visibilitychange",()=>{document.hidden&&this.active&&(this.save(),this.mode||this.show("pause"))})}h;port;state;input;prefs=ny();root=document.querySelector("#menu");saves;mode="title";active=!1;warning="";last=0;result;save(){if(!this.active)return;const e={...this.state,port:this.port.save()};this.saves.saveRun(e)||(this.warning="Can’t save. Device storage is full."),this.last=this.state.min}logbook(){try{return JSON.parse(this.h.storage.getItem("ctg-port.logbook")||"[]")}catch{return[]}}play(e){const t=e.run;t?(t.logbook=this.logbook(),Object.assign(this.state,{min:t.min,phase:t.phase,money:t.money,needs:{...t.needs}})):(Object.assign(this.state,{min:e.min,phase:e.phase,money:e.money,needs:e.needs}),e=e.port),this.port.restore(e),this.port.enter({lon:91.806,lat:22.303},"start"),this.active=!0,this.back(),this.save()}back(){this.mode="",this.root.hidden=!0,this.root.replaceChildren(),document.body.classList.remove("overlay"),this.input.reset()}show(e){this.input.binding="",this.mode=e,this.root.hidden=!1,this.input.reset(),document.body.classList.add("overlay");const t=this.saves.loadRun(),n=this.saves.runs(),s=this.result,r=this.warning?Ne(this.warning,"red"):"",a=(c,h)=>Al("ink",[12,16],`<h2 class="t-head">${c}</h2>${r}${h}`,"col g12 dialog"),o=zt("back","Back");let l="";if(e==="title"){const c=t?.port?.run;l=`<div class="title-art"><img class="bg" src="${this.h.assets.url("ctg-port/ui/bg_title.jpg")}" alt=""><img class="dither" src="${this.h.assets.url("ctg-port/ui/dither.png")}" alt=""></div>
 <div class="home col g12"><h1>${w2(innerHeight<540?4:7)}</h1>${yt("Chittagong Port · Bangladesh")}${r}
 ${c?zt("resume",`Resume · ${c.stats.jobs} shifts`,"mustard"):""}${zt("new","New run",c?"paper":"mustard")}
 <div class="row g8">${zt("logbook","Logbook")}${zt("past","Past runs")}${zt("about","About me")}</div><div class="row g8">${zt("settings","Settings")}${zt("credits","Credits")}</div>
 </div><div class="credit t-body">${fr.credit}</div>`}if(e==="new"&&(l=a("New run",`<div class="row g12"><label>Start in <select id="season">${fa.map(c=>`<option ${c==="spring"?"selected":""}>${c}</option>`).join("")}</select></label>
 <label>Docker <select id="who"><option>man</option><option>woman</option></select></label></div>
 <label class="row g8"><input id="storms" type="checkbox" checked> Cyclone signals</label>
 <label>Seed <input maxlength="32" id="seed" value="${_c()}"></label>
 ${Ne(t?"Starting replaces your current run.":"A friend can use this seed to get the same jobs.","mut")}
 ${zt("start","Start at Gate 1","mustard")}${o}`)),e==="logbook"&&(l=a("Ship logbook",this.logbook().map(c=>Al("slot",[4,6],yt(Yi(c.ship))+Ne(`Day ${Number(c.day)} · ${Yi(c.berth||"Anchorage")} · ${Number(c.moves)} moves`),"col g4")).join("")+(this.logbook().length?"":Ne("Finish a ship job to record her name, berth and cargo moves.","mut"))+o)),e==="settings"&&(l=a("Settings",iy(this.prefs,this.input)+o)),e==="credits"&&(l=a("Credits",`<div class="col g12 credits">${ry.split(`
`).slice(6).filter(c=>c.trim()).map(c=>c.startsWith("## ")?yt(c.slice(3),"mint"):Ne(c.replace(/^- /,"").replace(/https?:\/\/[^\s]+/g,h=>`<a href="${h}" target="_blank" rel="noopener">${new URL(h).hostname}</a>`))).join("")}</div>`+o)),e==="about"&&(l=a("About me",`<p>I’m <a href="https://tanziro.com/" target="_blank" rel="noopener">Tanzir Rahman</a>. I make browser games about places and everyday work in Bangladesh.</p><p>At Chittagong Port, the river sets the pace. In High Water you have until the next high tide to get a ship ready to sail.</p>${Ne("The layout, tides and pay are for the game only.","mut")}${o}`)),e==="pause"){const c=this.port.save().run;l=a("Paused",`${Ne(`${Yi(c.seed)} · ${c.stats.jobs} shifts · ${c.money} taka`)}${zt("continue","Resume","mustard")}${c.job?zt("quit","Give up this job"):""}${zt("settings","Settings")}${zt("export","Export save")}${zt("title","Return to title")}`)}e==="past"&&(l=a("Past runs",`<div class="col g6">${n.map((c,h)=>`<div class="row sp g16">${yt(Number(c.score).toLocaleString())} ${Ne(Yi(c.seed))} ${zt("replay"+h,"Replay seed")}</div>`).join("")||Ne("Your best 50 finished runs will appear here.")}</div>
 ${Ne("Safari may clear saves after seven days away. Import adds past runs and leaves your current shift alone.","mut")}
 <div class="row g12">${zt("export","Export")}<label class="btn p-paper">Import<input type="file" hidden accept=".txt"></label>${o}</div>`)),(e==="ended"||e==="share")&&(l=a(e==="ended"?"The port took your pass":"High Water",`<div id="card" class="col g8">${yt("Chittagong Port · Bangladesh")}<span class="t-hero must">${s.score}</span>${Ne(`${s.jobs} shifts · ${s.moves} moves · ${s.ships} ships`)}${Ne(`Day ${s.days} · ${Yi(s.seed)}`)}</div>
 ${zt("share","Save share card","mustard")}${zt("export","Export")}${zt("title","Title")}`)),this.root.innerHTML=l}choose(e){const t=n=>this.root.querySelector("#"+n).value;if(e==="share"){this.show("share"),sy(this.h,this.result);return}if(e==="start")return this.play({run:Io({seed:Yi(t("seed"))||_c(),who:t("who"),season:t("season"),storms:this.root.querySelector("#storms").checked})});if(e.startsWith("replay")){const n=this.saves.runs()[Number(e.slice(6))];return this.play({run:Io({seed:Yi(n.seed),season:fa.includes(n.season)?n.season:"spring",who:n.who==="woman"?"woman":"man"})})}if(e==="resume")return this.play(this.saves.loadRun());if(e==="continue")return this.back();if(e==="quit"){this.back(),this.input.press("quit");return}if(e==="back"&&(e=this.active?"pause":"title"),e==="title"&&(this.save(),this.active=!1),e==="export"){this.save(),cy("high-water.txt",this.saves.exportAll());return}this.show(e)}tick(){return this.input.pressed("pause")?(this.mode?this.mode==="pause"?this.back():this.mode!=="title"&&this.choose("back"):(this.save(),this.show("pause")),!1):this.mode?((this.input.pressed("enter")||this.input.pressed("act"))&&this.root.querySelector(".p-mustard")?.click(),!1):(this.state.min-this.last>=gi.everyS&&this.save(),!0)}}const uy={KeyW:"up",ArrowUp:"up",KeyS:"down",ArrowDown:"down",KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right",ShiftLeft:"fast",ShiftRight:"fast",Space:"act",KeyE:"act",KeyB:"bike",KeyF:"second",KeyC:"crew",KeyG:"crew",KeyM:"chart",Escape:"pause",KeyJ:"board",Digit1:"1",Digit2:"2",Digit3:"3",Enter:"enter",KeyT:"stall",KeyR:"rest",KeyH:"help"};class dy{keys={...uy};heldSet=new Set;edges=new Set;x=0;z=0;binding="";rebind=()=>{};padKeys=new Set;padX=0;padZ=0;poll(){const e=navigator.getGamepads?.()[0];if(!e){this.padKeys.clear(),this.padX=this.padZ=0;return}this.padX=Math.abs(e.axes[0])>.18?e.axes[0]:0,this.padZ=Math.abs(e.axes[1])>.18?e.axes[1]:0;const t=["act","close","second","crew","bike","board","lt","rt","chart","pause","fast","stall","up","down","left","right"];for(let n=0;n<t.length;n++){const s=t[n];e.buttons[n]?.pressed?(this.padKeys.has(s)||this.press(s),this.padKeys.add(s)):this.padKeys.delete(s)}}press(e){this.edges.add(e)}held=e=>this.heldSet.has(e)||this.padKeys.has(e);pressed=e=>this.edges.has(e);axis=e=>e==="moveX"||e==="trolley"?this.padX+this.x+Number(this.held("right"))-Number(this.held("left")):this.padZ+this.z+Number(this.held("down"))-Number(this.held("up"));reset=()=>{this.heldSet.clear(),this.edges.clear(),this.x=this.z=0};constructor(){addEventListener("blur",this.reset),addEventListener("keydown",o=>{if(this.binding){o.preventDefault();const c=this.binding;this.binding="",this.rebind(o.code,c);return}if(o.target instanceof HTMLInputElement||o.target instanceof HTMLSelectElement)return;const l=this.keys[o.code];l&&(o.preventDefault(),!o.repeat&&(this.heldSet.add(l),this.press(l)))}),addEventListener("keyup",o=>this.heldSet.delete(this.keys[o.code]));const e=document.querySelector("#controls");e.innerHTML='<div class="stick p-slot"><div class="thumb p-paper"></div></div>';const t=e.querySelector(".stick"),n=t.firstElementChild;let s=-1,r=0;const a=o=>{if(o.pointerId!==s)return;const l=t.getBoundingClientRect(),c=o.clientX-l.left-l.width/2,h=o.clientY-l.top-l.height/2,u=Math.max(32,Math.hypot(c,h));this.x=c/u,this.z=h/u,n.style.transform=`translate(${Math.round(this.x*32)}px,${Math.round(this.z*32)}px)`};t.onpointerdown=o=>{s=o.pointerId,t.setPointerCapture(s),o.timeStamp-r<340&&this.heldSet.add("fast"),r=o.timeStamp,a(o)},t.onpointermove=a,t.onlostpointercapture=()=>{s=-1,this.x=this.z=0,this.heldSet.delete("fast"),n.style.transform=""}}}function fy(i){const e=document.querySelector("#sea"),t=new IM({canvas:e,antialias:!0});t.shadowMap.enabled=!0,t.shadowMap.type=lr;const n=()=>{t.setPixelRatio(Math.min(innerWidth<900?1:1.5,devicePixelRatio)),t.setSize(innerWidth,innerHeight,!1)};n(),addEventListener("resize",n);const s=new dy,r={min:0,phase:.37,money:Es.money,needs:{energy:1,fuel:1}},a=new Map,o="high-water.",l={renderer:t,uiRoot:document.querySelector("#port"),input:s,lang:"en",assets:{url:f=>new URL("./"+f,document.baseURI).href},clock:{now:()=>r.min,tidePhase:()=>r.phase},wallet:{money:()=>r.money,add:f=>{r.money+=f},spend:f=>f>r.money?!1:(r.money-=f,!0)},needs:{get:()=>r.needs,set:f=>Object.assign(r.needs,f)},storage:{getItem:f=>localStorage.getItem(o+f),setItem:(f,p)=>localStorage.setItem(o+f,p),removeItem:f=>localStorage.removeItem(o+f)},events:{emit:(f,p)=>a.get(f)?.forEach(_=>_(p)),on:(f,p)=>(a.has(f)||a.set(f,new Set),a.get(f).add(p),()=>a.get(f)?.delete(p))}},c=new hy(l,i,r,s);new ty(l,i,c),document.addEventListener("click",f=>{f.target.closest('[data-key="pause"]')&&s.press("pause")});const h=new Rm;h.connect(document);let u=0;function d(){for(s.poll(),h.update(),u+=Math.min(.25,h.getDelta());u>=Dt.stepS;)c.tick()&&(i.step(Dt.stepS),r.min+=Dt.stepS),s.edges.clear(),u-=Dt.stepS;if(c.mode)return;const{scene:f,camera:p}=i.render(u/Dt.stepS);t.render(f,p)}return async()=>{await i.load(l),i.enter({lon:91.806,lat:22.303},"start"),c.show("title"),"serviceWorker"in navigator&&navigator.serviceWorker.register(l.assets.url("sw.js")).catch(()=>{}),t.setAnimationLoop(d)}}const kd=document.createElement("style");kd.textContent=Wd();document.head.append(kd);try{await fy(new j2)()}catch(i){document.querySelector("#menu").textContent="The port could not open. Check your connection and WebGL, then refresh.",console.error(i)}
