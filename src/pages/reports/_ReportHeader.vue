<template>
	<header class="flex items-center justify-start tw:gap-x-2">
		<div class="" style="height: 2cm; width: 2cm; overflow: hidden">
			<img
				class="tw:h-full tw:w-full tw:scale-150 tw:object-cover tw:object-center"
				src="./../../assets/logo-square.png"
			/>
		</div>
		<div class="">
			<p class="tw:font-bold">{{ config.INS_DESC }}</p>
			<p class="tw:text-2xl">{{ config.INS_NAME }}</p>
			<p class="tw:text-sm tw:font-light">Jl Abc 2/A Demangan Bangkalan</p>
		</div>
	</header>
	<hr class="tw:my-2 tw:border-t tw:border-black/50" />
</template>
<script setup>
import config from 'src/config';
</script>
<style scoped>
p {
	margin: 0;
}
</style>
