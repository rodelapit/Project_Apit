// Re-export the component from components/Login so existing imports keep working.
import Login from './components/Login';

// Lightweight DOM behavior for the login page (focus states, submit feedback)
if (typeof window !== 'undefined') {
	document.addEventListener('DOMContentLoaded', function () {
		const inputs = document.querySelectorAll('.login-page .input');

		inputs.forEach((input) => {
			input.addEventListener('focus', () => input.classList.add('is-focused'));
			input.addEventListener('blur', () => input.classList.remove('is-focused'));
		});

		const form = document.querySelector('#loginForm');
		if (form) {
			form.addEventListener('submit', (e) => {
				const btn = form.querySelector('button[type="submit"]');
				if (btn) {
					btn.disabled = true;
					const original = btn.innerHTML;
					btn.innerHTML = 'Signing in...';
					setTimeout(() => {
						btn.disabled = false;
						btn.innerHTML = original;
					}, 8000);
				}
			});
		}
	});
}

export default Login;
