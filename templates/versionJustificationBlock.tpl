<section class="item versionJustification" aria-labelledby="versionJustificationLabel">
	<div class="versionJustification__content">
		<h2 class="label" id="versionJustificationLabel">
			{translate key="plugins.generic.authorVersion.versionJustification"}
		</h2>
		<div class="value versionJustification__text" id="versionJustificationText">
			{$versionJustification|escape}
		</div>
		<button
			type="button"
			class="versionJustification__toggle"
			aria-controls="versionJustificationText"
			aria-expanded="false"
			data-show-more-label="{translate|escape key="plugins.generic.authorVersion.versionJustification.showMore"}"
			data-show-less-label="{translate|escape key="plugins.generic.authorVersion.versionJustification.showLess"}"
			hidden
		>
			{translate key="plugins.generic.authorVersion.versionJustification.showMore"}
		</button>
	</div>
</section>
<script>
{literal}
(function () {
    const block = document.currentScript.previousElementSibling;
    const text = block.querySelector('.versionJustification__text');
    const toggle = block.querySelector('.versionJustification__toggle');
    let isExpanded = false;
    let lastWidth = null;

    const authorsBlock = block.parentElement.querySelector(':scope > .item.authors');
    if (authorsBlock) {
        authorsBlock.before(block);
    }

    function overflowsWhenCollapsed() {
        const wasCollapsed = text.classList.contains('is-collapsed');
        text.classList.add('is-collapsed');
        const overflows = text.scrollHeight > text.clientHeight + 1;
        text.classList.toggle('is-collapsed', wasCollapsed);
        return overflows;
    }

    function refresh() {
        const canCollapse = overflowsWhenCollapsed();
        toggle.hidden = !canCollapse;
        text.classList.toggle('is-collapsed', canCollapse && !isExpanded);
        toggle.setAttribute('aria-expanded', String(isExpanded));
        toggle.textContent = isExpanded ? toggle.dataset.showLessLabel : toggle.dataset.showMoreLabel;
    }

    toggle.addEventListener('click', function () {
        isExpanded = !isExpanded;
        refresh();
    });

    refresh();

    if (window.ResizeObserver) {
        new ResizeObserver(function () {
            if (text.clientWidth === lastWidth) {
                return;
            }
            lastWidth = text.clientWidth;
            refresh();
        }).observe(text);
    }

    if (document.fonts) {
        document.fonts.ready.then(refresh);
    }
})();
{/literal}
</script>
