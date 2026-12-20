const tabs = document.querySelectorAll('[role="tab"]');
for (const tab of tabs) {
    tab.addEventListener('click', () => {
        for (const item of tabs) {
            const selected = item === tab;
            const panel = document.getElementById(item.getAttribute('aria-controls'));
            if (!selected) {
                const video = panel.querySelector('video');
                if (video) video.pause();
            }
            item.setAttribute('aria-selected', String(selected));
            panel.hidden = !selected;
        }
    });
    tab.addEventListener('keydown', (event) => {
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
        event.preventDefault();
        const index = [...tabs].indexOf(tab);
        const next = tabs[(index + (event.key === 'ArrowRight' ? 1 : -1) + tabs.length) % tabs.length];
        next.focus();
        next.click();
    });
}
