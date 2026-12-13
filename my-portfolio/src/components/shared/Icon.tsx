export function Icon({ name, className = "" }: { name: string; className?: string }) {
	return <svg className={`icon ${className}`} aria-hidden="true"><use href={`#icon-${name}`} /></svg>;
}

export function IconSymbols() {
	return <svg aria-hidden="true" width="0" height="0" style={{ position: "absolute", overflow: "hidden" }}>
		<symbol id="icon-arrow" viewBox="0 0 24 24"><path d="M4 12h15M13 6l6 6-6 6" /></symbol>
		<symbol id="icon-up" viewBox="0 0 24 24"><path d="M12 19V5M6 11l6-6 6 6" /></symbol>
		<symbol id="icon-share" viewBox="0 0 24 24"><path d="M12 15V3m-4 4 4-4 4 4M7 10H4v11h16V10h-3" /></symbol>
		<symbol id="icon-check" viewBox="0 0 24 24"><path d="m4 12 5 5L20 6" /></symbol>
		<symbol id="icon-cross" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18" /></symbol>
		<symbol id="icon-star" viewBox="0 0 24 24"><path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1.1 6.2-5.6-2.9-5.6 2.9 1.1-6.2L3 9.6l6.2-.9z" /></symbol>
		<symbol id="icon-fork" viewBox="0 0 24 24"><circle cx="6" cy="4" r="2" /><circle cx="18" cy="4" r="2" /><circle cx="12" cy="20" r="2" /><path d="M6 6v3c0 3 6 2 6 6v3M18 6v3c0 3-6 2-6 6" /></symbol>
		<symbol id="icon-play" viewBox="0 0 24 24"><path d="m8 5 11 7-11 7z" /></symbol>
		<symbol id="icon-pause" viewBox="0 0 24 24"><path d="M8 5v14M16 5v14" /></symbol>
		<symbol id="icon-prev" viewBox="0 0 24 24"><path d="M6 5v14M18 6l-9 6 9 6z" /></symbol>
		<symbol id="icon-next" viewBox="0 0 24 24"><path d="M18 5v14M6 6l9 6-9 6z" /></symbol>
		<symbol id="icon-reset" viewBox="0 0 24 24"><path d="M4 9V4M4 4h5M4 4l3 3a8 8 0 1 1-2 9" /></symbol>
	</svg>;
}
