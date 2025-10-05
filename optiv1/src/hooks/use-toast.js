// Minimal `useToast` hook — provides a named export `useToast` which returns
// an object with a `toast` function. The toast function renders a small
// notification element into the DOM and auto-removes it after a timeout.
// This is intentionally small and dependency-free so your app can call
// `const { toast } = useToast()` and show simple messages.

export function useToast() {
	const toast = (opts = {}) => {
		try {
			const id = 'app-toast-container';
			let container = document.getElementById(id);
			if (!container) {
				container = document.createElement('div');
				container.id = id;
				Object.assign(container.style, {
					position: 'fixed',
					right: '1rem',
					bottom: '1rem',
					zIndex: 9999,
					display: 'flex',
					flexDirection: 'column',
					gap: '0.5rem',
					alignItems: 'flex-end',
				});
				document.body.appendChild(container);
			}

			const el = document.createElement('div');
			el.setAttribute('role', 'status');
			el.style.minWidth = '200px';
			el.style.maxWidth = '360px';
			el.style.padding = '12px 14px';
			el.style.borderRadius = '8px';
			el.style.boxShadow = '0 8px 24px rgba(0,0,0,0.12)';
			el.style.transition = 'transform 200ms ease, opacity 200ms ease';
			el.style.transform = 'translateY(8px)';
			el.style.opacity = '0';
			el.style.background = opts.variant === 'destructive' ? '#dc2626' : 'white';
			el.style.color = opts.variant === 'destructive' ? 'white' : '#0f172a';
			el.style.border = '1px solid rgba(15,23,42,0.06)';

			const title = document.createElement('div');
			title.style.fontWeight = '600';
			title.style.marginBottom = opts.description ? '6px' : '0';
			title.textContent = opts.title || '';

			const desc = document.createElement('div');
			desc.style.fontSize = '13px';
			desc.style.opacity = opts.variant === 'destructive' ? '0.95' : '0.85';
			desc.textContent = opts.description || '';

			el.appendChild(title);
			if (opts.description) el.appendChild(desc);
			container.appendChild(el);

			// animate in
			requestAnimationFrame(() => {
				el.style.transform = 'translateY(0)';
				el.style.opacity = '1';
			});

			const timeout = typeof opts.duration === 'number' ? opts.duration : 3000;
			const timer = setTimeout(() => {
				el.style.transform = 'translateY(8px)';
				el.style.opacity = '0';
				setTimeout(() => el.remove(), 220);
			}, timeout);

			// allow manual dismiss on click
			el.addEventListener('click', () => {
				clearTimeout(timer);
				el.style.transform = 'translateY(8px)';
				el.style.opacity = '0';
				setTimeout(() => el.remove(), 220);
			});
		} catch (e) {
			// fallback: console (ensures calling code doesn't crash)
			// eslint-disable-next-line no-console
			console.log('toast:', opts.title, opts.description);
		}
	};

	return { toast };
}

export default useToast;
