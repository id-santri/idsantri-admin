<template>
	<li>
		{{ title }}
		<ul class="">
			<li v-for="(val, index) in laporan" :key="index" class="tw:flex tw:items-center tw:gap-2">
				<span
					class="text-caption text-italic tw:inline-block tw:shrink-0 tw:w-32 tw:overflow-hidden tw:whitespace-nowrap tw:text-ellipsis"
				>
					&mdash; {{ index }}:
				</span>
				<template v-if="component == 'rating'">
					<q-rating :model-value="val" readonly color="orange-10" />
				</template>
				<template v-else-if="component == 'span'">
					<span class="tw:inline-block"> {{ val }} {{ unit }}</span>
				</template>
			</li>
			<li class="text-caption" v-if="keterangan">&mdash; {{ keterangan }}</li>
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
	component: {
		type: String,
		default: 'span',
	},
	unit: {
		type: String,
		default: () => '',
	},
});
const keterangan = computed(() => props.objLaporan?.keterangan);
const laporan = computed(() => {
	const { keterangan, ...rest } = props.objLaporan;
	const map = Object.fromEntries(
		Object.entries(rest).map(([key, value]) => {
			if (key == 'mck' || key == 'pjgt') {
				key = key.toUpperCase();
			} else {
				key = snakeToTitleCase(key);
			}
			return [key, value];
		}),
	);
	return map;
});
</script>
<style lang=""></style>
