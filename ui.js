'use strict';
window.ui = (() => {
  const shapes = {
    pill:'<path d="m8 17-1 1a5 5 0 0 1-7-7l7-7a5 5 0 0 1 7 7l-6 6Z" transform="translate(4 1)"/><path d="m8 9 7 7"/>',
    list:'<rect x="5" y="4" width="15" height="17" rx="2"/><rect x="9" y="2" width="7" height="4" rx="1"/><path d="m8 11 1 1 2-3m2 2h4M8 16h2m3 0h4"/>',
    people:'<circle cx="9" cy="8" r="3"/><path d="M3 20v-2a6 6 0 0 1 12 0v2M15 5a3 3 0 0 1 0 6m2 3a5 5 0 0 1 4 5"/>',
    life:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4"/><path d="m5.5 5.5 3.5 3.5m6 6 3.5 3.5m0-13L15 9m-6 6-3.5 3.5"/>',
    access:'<circle cx="12" cy="4.5" r="1.6"/><path d="M4 9c5 1.8 11 1.8 16 0m-8 1v4m0 0-4 7m4-7 4 7"/>',
    pin:'<path d="M19 9c0 5-7 12-7 12S5 14 5 9a7 7 0 1 1 14 0Z"/><circle cx="12" cy="9" r="2.3"/>',
    sound:'<path d="M11 5 6 9H3v6h3l5 4zM15 8a6 6 0 0 1 0 8m3-11a10 10 0 0 1 0 14"/>',
    pause:'<path d="M8 5v14m8-14v14"/>', stop:'<rect x="6" y="6" width="12" height="12" rx="2"/>',
    book:'<path d="M12 6C8 3 5 3 2 4v14c4-1 7 0 10 2 3-2 6-3 10-2V4c-3-1-6-1-10 2Zm0 0v14"/>',
    map:'<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3Zm6-3v15m6-12v15"/>',
    flag:'<path d="M5 21V3m0 1c5-4 9 4 15 0v10c-6 4-10-4-15 0"/>',
    kit:'<rect x="2" y="7" width="20" height="14" rx="3"/><path d="M8 7V5c0-2 1-2 2-2h4q2 0 2 2v2m-4 4v6m-3-3h6"/>',
    close:'<path d="m6 6 12 12M18 6 6 18"/>',back:'<path d="m14 5-7 7 7 7"/>',next:'<path d="m9 5 7 7-7 7"/>', arrow:'<path d="M4 12h15m-6-6 6 6-6 6"/>',
    print:'<path d="M7 8V3h10v5M7 17H4V9h16v8h-3"/><path d="M7 14h10v7H7zM16 11h1"/>',
    play:'<path d="m8 4 12 8-12 8z"/>', clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
    leaf:'<path d="M3 17c4-11 10-13 18-13-1 7-4 13-11 13M3 21 16 8"/>',
    check:'<path d="m4 13 5 5L20 6"/>', chat:'<path d="M20 15a3 3 0 0 1-3 3H9l-6 3 1-6a8 8 0 0 1-1-4 8 8 0 0 1 8-8h2a8 8 0 0 1 7 12Z"/>',
    compass:'<circle cx="12" cy="12" r="9"/><path d="m16 8-3 5-5 3 3-5z"/>', drop:'<path d="M12 2c-2 4-7 9-7 13a7 7 0 0 0 14 0c0-4-5-9-7-13Z"/>',
    sun:'<circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/>', download:'<path d="M12 3v12m-5-5 5 5 5-5M4 17v4h16v-4"/>'
  };
  const e = x => String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const icon = (name,size=20) => '<svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" width="'+size+'" height="'+size+'" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+(shapes[name]||'')+'</svg>';
  const link = (href,label,cls='secondary',ic='') => '<a class="'+cls+'" href="'+e(href)+'">'+(ic?icon(ic):'')+e(label)+'</a>';
  const listen = (key,label='Ouvir') => '<button type="button" class="listen" data-audio="'+e(key)+'" aria-label="'+e(label)+'" aria-pressed="false">'+icon('sound')+'<span>'+e(label)+'</span></button>';
  const crumb = (section,href='#inicio')=>'<div class="crumb">'+link(href,section,'back','back')+'</div>';
  const tag = (name,ic='book')=>'<div class="kicker">'+icon(ic,15)+e(name)+'</div>';
  return {e,icon,link,listen,crumb,tag};
})();
