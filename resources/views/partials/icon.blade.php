@php($sz = (isset($s) && is_numeric($s)) ? $s : 16)
<svg width="{{ $sz }}" height="{{ $sz }}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="{{ $w ?? 2 }}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
@switch($n)
@case('arrow')<path d="M5 12h14M13 6l6 6-6 6"/>@break
@case('search')<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>@break
@case('menu')<path d="M4 7h16M4 12h16M4 17h16"/>@break
@case('monitor')<rect x="3" y="4" width="18" height="14" rx="2"/><path d="M8 21h8M12 18v3"/>@break
@case('download')<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>@break
@case('copy')<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>@break
@case('check')<path d="M5 12l5 5L20 7"/>@break
@case('info')<circle cx="12" cy="12" r="9"/><path d="M12 8h.01M11 12h1v4h1"/>@break
@case('calendar')<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>@break
@case('pin')<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>@break
@case('grid')<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>@break
@case('expand')<path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/>@break
@case('close')<path d="M6 6l12 12M18 6L6 18"/>@break
@case('left')<path d="M15 6l-6 6 6 6"/>@break
@case('right')<path d="M9 6l6 6-6 6"/>@break
@case('mail')<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>@break
@case('chat')<path d="M21 12a8.5 8.5 0 0 1-12.6 7.4L3 21l1.6-5.2A8.5 8.5 0 1 1 21 12z"/><circle cx="8.5" cy="12" r="1" fill="currentColor" stroke="none"/><circle cx="12.5" cy="12" r="1" fill="currentColor" stroke="none"/><circle cx="16.5" cy="12" r="1" fill="currentColor" stroke="none"/>@break
@case('linkedin')<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/>@break
@case('video')<rect x="2.5" y="5" width="19" height="14" rx="4"/><path d="M10 9.2v5.6l4.8-2.8z" fill="currentColor"/>@break
@case('music')<path d="M9 18V6l11-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>@break
@case('people')<circle cx="9" cy="8" r="3.2"/><path d="M3 19c0-3.3 2.7-5.5 6-5.5s6 2.2 6 5.5"/><circle cx="17" cy="9" r="2.4"/><path d="M16 13.6c2.9.1 5 2 5 4.9"/>@break
@case('external')<path d="M14 4h6v6M10 14 20 4M19 14v4a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h4"/>@break
@case('send')<path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"/>@break
@case('user')<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5"/>@break
@case('loop')<path d="M20 11a8 8 0 0 0-14.6-4.5M4 4v4h4"/><path d="M4 13a8 8 0 0 0 14.6 4.5M20 20v-4h-4"/>@break
@case('code')<path d="M8 6l-6 6 6 6M16 6l6 6-6 6"/>@break
@case('briefcase')<rect x="3" y="7" width="18" height="13" rx="2.5"/><path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7M3 13h18"/>@break
@endswitch
</svg>
