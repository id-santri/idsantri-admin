<template>
	<template v-if="kegiatan?.length">
		<ul class="">
			<li v-for="i in kegiatan" :key="i.id">
				<span class=""> &mdash; {{ i.nama }}</span>
				<span class="text-caption text-italic"> ({{ i.siklus }}) </span>
			</li>
		</ul>
	</template>
	<template v-else>
		<span class="text-italic text-caption">Tidak ada data</span>
	</template>
</template>
<script setup>
defineProps({
	kegiatan: { type: Array },
});
</script>
<style lang=""></style>
