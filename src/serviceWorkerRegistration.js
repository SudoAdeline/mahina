export function register() {
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker
        .register('/service-worker.js')
        .then((reg) => console.log('Mahina SW registered:', reg.scope))
        .catch((err) => console.log('Mahina SW registration failed:', err));
    });
  }
}
