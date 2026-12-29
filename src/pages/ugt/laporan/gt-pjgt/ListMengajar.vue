<template>
	<!-- <li> -->
	<!-- <span class="tw">{{ title }}</span> -->
	<ul class="tw:list-[circle] tw:ml-0 tw:pl-4">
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
			<!-- {{ bisyarah }} -->
			<ul class="">
				<template v-if="bisyarah">
					<li class="tw:flex tw:items-center tw:gap-2">
						<span
							class="text-caption text-italic tw:inline-block tw:shrink-0 tw:w-28 tw:overflow-hidden tw:whitespace-nowrap tw:text-ellipsis"
							>&mdash; Nominal:
						</span>
						<span class="tw:inline-block">
							{{ bisyarah?.nominal?.toRupiah() }}
						</span>
					</li>
					<li class="tw:flex tw:items-center tw:gap-2">
						<span
							class="text-caption text-italic tw:inline-block tw:shrink-0 tw:w-28 tw:overflow-hidden tw:whitespace-nowrap tw:text-ellipsis"
							>&mdash; Tepat Waktu:
						</span>
						<span class="tw:inline-block">
							{{ bisyarah?.tepat_waktu ? 'Ya' : 'Tidak' }}
						</span>
					</li>
					<li class="tw:flex tw:items-center tw:gap-2">
						<span
							class="text-caption text-italic tw:inline-block tw:shrink-0 tw:w-28 tw:overflow-hidden tw:whitespace-nowrap tw:text-ellipsis"
							>&mdash; Tanggal Terima:
						</span>
						<span class="tw:inline-block">
							{{ formatDate(bisyarah?.tgl_terima, 'dd MMMM yyyy') }}
							|
							{{ bacaHijri(masehiToHijri(bisyarah?.tgl_terima)) }}
						</span>
					</li>
				</template>
				<template v-else>
					<li class="text-caption text-italic">&mdash; Tidak ada data bisyarah</li>
				</template>
			</ul>
		</li>
	</ul>
	<!-- </li> -->
	<!-- <pre>
mengajar: {{ mengajar }}
bisyarah: {{ bisyarah }}
	</pre> -->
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
