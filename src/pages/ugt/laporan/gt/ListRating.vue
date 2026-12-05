<template>
	<li>
		{{ title }}
		<ul class="">
			<li v-for="(val, index) in laporan" :key="index" class="api-value tw:flex tw:items-center tw:gap-3">
				<span
					class="text-caption text-italic tw:inline-block tw:shrink-0 tw:w-16 tw:overflow-hidden tw:whitespace-nowrap tw:text-ellipsis"
				>
					&mdash; {{ index }}:
				</span>
				<q-rating :model-value="val" readonly color="orange-10" />
			</li>
		</ul>
	</li>
</template>
<script setup>
import { snakeToTitleCase } from 'src/utils/format-text';
import { computed } from 'vue';

const props = defineProps({
	title: {
		type: String,
		default: '',
	},
	objLaporan: {
		type: Object,
		default: () => ({}),
	},
});

const { pjgt, ...rest } = props.objLaporan;
const laporan = computed(() => {
	const map = Object.fromEntries(
		Object.entries(props.objLaporan).map(([key, value]) => {
			key == 'mck' || key == 'pjgt' ? (key = key.toUpperCase()) : (key = snakeToTitleCase(key));
			return [key, value];
		}),
	);
	return map;
});
</script>
<style lang=""></style>
