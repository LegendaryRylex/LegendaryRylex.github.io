document.addEventListener('DOMContentLoaded', () => {
	for (const img of document.querySelectorAll('.sl-markdown-content img[src^="/media/"]')) {
		if (img.closest('a')) continue;
		const src = img.getAttribute('src');
		const link = document.createElement('a');
		link.className = 'zoom';
		link.href = src.endsWith('.webp') ? src.replace(/\/([^/]+)$/, '/full/$1') : src;
		link.setAttribute('aria-label', `Open full size: ${img.alt}`);
		img.replaceWith(link);
		link.append(img);
	}
});

document.addEventListener('click', (event) => {
	const link = event.target.closest('a.zoom');
	if (!link || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
	event.preventDefault();
	let view = document.querySelector('dialog.zoom-view');
	if (!view) {
		view = document.createElement('dialog');
		view.className = 'zoom-view';
		view.innerHTML = '<img alt="">';
		view.addEventListener('click', (e) => {
			const img = view.querySelector('img');
			if (e.target === img && img.naturalWidth > img.clientWidth && !view.classList.contains('actual')) {
				view.classList.add('actual');
				return;
			}
			view.close();
		});
		view.addEventListener('close', () => view.classList.remove('actual'));
		document.body.append(view);
	}
	const img = view.querySelector('img');
	const small = link.querySelector('img')?.src;
	img.onerror = () => {
		img.onerror = null;
		if (small) img.src = small;
	};
	img.src = link.href;
	img.alt = link.querySelector('img')?.alt ?? '';
	view.showModal();
});
