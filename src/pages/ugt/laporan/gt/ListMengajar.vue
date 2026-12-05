<template>
	<li>
		<span class="tw">{{ title }}</span>
		<ul class="tw:list-[circle] tw:ml-4 tw:pl-4">
			<li>
				<span class="">Mengajar</span>

				<ul class="tw:list-none">
					<template v-if="mengajar?.length">
						<li v-for="(item, index) in mengajar" :key="item.id ?? index" class="">
							<ul class="tw:list-none">
								<li>
									&mdash;
									<span class="text-caption text-italic text-green-4">Status:</span>
									{{ item.status }} |
									<span class="text-caption text-italic text-green-4">Tingkat:</span>
									{{ item.tingkat }} |
									<span class="text-caption text-italic text-green-4">Kelas:</span>
									{{ item.kelas }} |
									<span class="text-caption text-italic text-green-4">Jenis Murid:</span>
									{{ item.sex_murid }}
								</li>
							</ul>
						</li>
					</template>
					<template v-else>
						<li class="text-caption text-italic">&mdash; Tidak ada data mengajar</li>
					</template>
				</ul>
			</li>
			<li>
				Bisyarah
				<ul class="">
					<template v-if="bisyarah">
						<li class="api-value">
							<span class="text-caption text-italic">&mdash; Nominal:</span>
							{{ bisyarah?.nominal?.toRupiah() }}
						</li>
						<li class="api-value">
							<span class="text-caption text-italic">&mdash; Tepat Waktu:</span>
							{{ bisyarah?.tepat_waktu ? 'Ya' : 'Tidak' }}
						</li>
						<li class="api-value">
							<span class="text-caption text-italic">&mdash; Tanggal Terima:</span>
							{{ formatDate(bisyarah?.tgl_terima, 'dd MMMM yyyy') }}
							|
							{{ bacaHijri(masehiToHijri(bisyarah?.tgl_terima)) }}
						</li>
					</template>
					<template v-else>
						<li class="text-caption text-italic">&mdash; Tidak ada data bisyarah</li>
					</template>
				</ul>
			</li>
		</ul>
	</li>
</template>
<script setup>
import { formatDate } from 'src/utils/format-date';
import { bacaHijri, masehiToHijri } from 'src/utils/hijri';

defineProps({
	title: {
		type: String,
		default: '',
	},
	mengajar: {
		type: Array,
		default: () => [],
	},
	bisyarah: {
		type: Object,
		default: () => ({}),
	},
});
</script>
<style lang=""></style>
