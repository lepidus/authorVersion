(function () {
    function moveToMainEntry(justificationBlock) {
        const mainEntry = document.querySelector('.main_entry');
        if (!mainEntry) {
            return;
        }

        const authorsBlock = mainEntry.querySelector('.item.authors');
        if (authorsBlock) {
            authorsBlock.after(justificationBlock);
        } else {
            mainEntry.prepend(justificationBlock);
        }
    }

    function setupToggle(justificationBlock) {
        const text = justificationBlock.querySelector('.versionJustification__text');
        const toggle = justificationBlock.querySelector('.versionJustification__toggle');
        if (!text || !toggle) {
            return;
        }

        text.classList.add('is-collapsed');
        if (text.scrollHeight <= text.clientHeight + 1) {
            text.classList.remove('is-collapsed');
            return;
        }

        toggle.hidden = false;
        toggle.addEventListener('click', function () {
            const isExpanded = !text.classList.toggle('is-collapsed');
            toggle.setAttribute('aria-expanded', String(isExpanded));
            toggle.textContent = isExpanded
                ? toggle.dataset.showLessLabel
                : toggle.dataset.showMoreLabel;
        });
    }

    function init() {
        const justificationBlock = document.querySelector('.item.versionJustification');
        if (!justificationBlock) {
            return;
        }

        moveToMainEntry(justificationBlock);
        setupToggle(justificationBlock);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
