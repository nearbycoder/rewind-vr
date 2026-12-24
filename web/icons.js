const icons={
  play:'<path d="M6 3.8v16.4L20 12Z" stroke="none" fill="currentColor"/>',
  rewind:'<path d="M11.8 4 1 12l10.8 8V4Zm10.5 0-10.8 8 10.8 8Z" stroke="none" fill="currentColor"/>',
  pause:'<path d="M5 4h5v16H5zm9 0h5v16h-5z" fill="currentColor" stroke="none"/>',
  close:'<path d="m5 5 14 14M5 19 19 5"/>',
  back:'<path d="m14.5 5-7 7 7 7"/>',
  next:'<path d="m9.5 5 7 7-7 7"/>',
  arrow:'<path d="M3 12h18M14 5l7 7-7 7"/>',
  up:'<path d="m5 15 7-7 7 7"/>',
  down:'<path d="m5 9 7 7 7-7"/>',
  menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
  folder:'<path d="M2 7V5a1 1 0 0 1 1-1h6l3 3h9a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1ZM2 10h20"/>',
  store:'<path d="M3 11v10h18V11M2 10l2-7h16l2 7M2 10q2.5 4.5 5 0 2.5 4.5 5 0 2.5 4.5 5 0 2.5 4.5 5 0M9 21v-6h6v6"/>',
  settings:'<path d="M2 5h5m4 0h11M2 12h11m4 0h5M2 19h7m4 0h9"/><circle cx="9" cy="5" r="2"/><circle cx="15" cy="12" r="2"/><circle cx="11" cy="19" r="2"/>',
  headset:'<path d="M4 5h16q2 0 2 3v9q0 2-2 2h-4l-4-4-4 4H4q-2 0-2-2V8q0-3 2-3Z"/><circle cx="7.5" cy="11" r="1.5"/><circle cx="16.5" cy="11" r="1.5"/>',
  pin:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/>',
  scan:'<path d="M3 8V4h5m8 0h5v4M3 16v4h5m8 0h5v-4M7 9v6m4-6v6m3-6v6m3-6v6"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  expand:'<path d="M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6"/>',
  sound:'<path d="M3 9h4l5-5v16l-5-5H3zm13-2q5 5 0 10m3-13q7 8 0 16"/>',
  mute:'<path d="M3 9h4l5-5v16l-5-5H3zm13 0 6 6m0-6-6 6"/>',
  star:'<path d="m12 2 3 6.5 7 1-5.1 5 .95 7L12 18l-6 3.5 1-7-5-5 7-1Z" fill="currentColor" stroke="none"/>',
  search:'<circle cx="10.6" cy="10.6" r="7.6"/><path d="m16 16 5 5"/>',
  download:'<path d="M12 2v13m-5-5 5 5 5-5M4 15v6h16v-6"/>',
  tape:'<rect x="1" y="4" width="22" height="16" rx="2"/><circle cx="7" cy="11" r="2.2"/><circle cx="17" cy="11" r="2.2"/><path d="M6 17h12"/>',
  card:'<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 9h20M6 15h5"/>',
  github:'<path stroke="none" fill="currentColor" d="M12 .75a11.5 11.5 0 0 0-3.64 22.41c.58.11.79-.25.79-.56v-2.15c-3.22.7-3.9-1.33-3.9-1.33-.52-1.35-1.28-1.71-1.28-1.71-1.05-.72.08-.7.08-.7 1.16.08 1.78 1.2 1.78 1.2 1.03 1.77 2.71 1.26 3.38.97.1-.74.4-1.26.73-1.55-2.56-.29-5.26-1.28-5.26-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.18 1.19a11 11 0 0 1 5.79 0c2.21-1.5 3.17-1.19 3.17-1.19.64 1.58.24 2.75.12 3.04a4.46 4.46 0 0 1 1.18 3.1c0 4.43-2.7 5.4-5.27 5.69.42.36.79 1.06.79 2.15v3.13c0 .31.21.68.79.56A11.5 11.5 0 0 0 12 .75Z"/>',
  tv:'<rect x="2" y="5" width="20" height="14" rx="3"/><path d="M6 22h12M9 5 6 2m9 3 3-3"/><path d="m10 9 5 3-5 3z" fill="currentColor"/>',
  chat:'<path d="M5 4h14q2 0 2 2v9q0 2-2 2h-8l-6 4v-4q-2 0-2-2V6q0-2 2-2Z"/><path d="M7 9h10M7 13h6"/>'
}
export function icon(name){
  return '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(icons[name]??'')+'</svg>'
}
export function iconsIn(root=document){
  for(const cell of root.querySelectorAll('[data-icon]'))cell.innerHTML=icon(cell.dataset.icon)
}
export function element(tag,cls,text){
  const e=document.createElement(tag)
  if(cls)e.className=cls
  if(text!==undefined)e.textContent=text
  return e
}
