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
