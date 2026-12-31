<template>
	<template v-if="tanggal">
		<span>{{ formatDate(tanggal, 'dd MMMM yyyy') }}</span>
		|
		<span>{{ bacaHijri(masehiToHijri(tanggal)) }}</span>
	</template>
	<template v-else>
		<span class="text-italic text-caption">Belum mengisi laporan</span>
	</template>
</template>
<script setup>
import { bacaHijri, masehiToHijri } from 'src/utils/hijri';
import { formatDate } from 'src/utils/format-date';

defineProps({
	tanggal: {
		type: String,
	},
});
</script>
<style lang=""></style>
