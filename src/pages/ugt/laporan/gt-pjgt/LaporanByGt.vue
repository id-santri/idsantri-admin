<template>
	<CardPage>
		<CardHeader title="Laporan Guru Tugas" :show-reload="true" @on-reload="getLaporan(params.id)"> </CardHeader>
		<div class="api-content" :class="{ 'is-loaded': hasLoaded }">
			<q-card-section class="q-pa-sm">
				<q-card bordered flat class="bg-green-11">
					<CardLoading :showing="loading" />
					<q-card-section class="q-pa-sm bg-green-1 text-green-10"> Data Guru Tugas </q-card-section>
					<q-card-section class="q-pa-sm">
						<q-markup-table flat dense class="bg-transparent">
							<tbody>
								<tr>
									<td class="text-caption text-italic">GT ID</td>
									<td class="">
										<q-btn
											size="sm"
											class="q-px-sm"
											color="green-10"
											dense
											outline
											:to="`/ugt/gt/${gt.id}`"
											icon-left
										>
											<q-icon name="sym_o_info" class="q-mr-sm" color="info" />
											<span class="api-value">{{ gt.id }}</span>
										</q-btn>
									</td>
									<td class="text-caption text-italic">Tahun Ajaran</td>
									<td class="">
										<span class="api-value">{{ gt.th_ajaran_h }} | {{ gt.th_ajaran_m }}</span>
									</td>
								</tr>
								<tr>
									<td class="text-caption text-italic">Nama GT</td>
									<td class="">
										<strong class="api-value">{{ gt.santri_nama }}</strong>
										<span class="api-value"> ({{ gt.santri_id }})</span>
									</td>
									<td class="text-caption text-italic">Status</td>
									<td class="">
										{{ config.locked ? 'Terkunci' : 'Terbuka' }}
										<q-icon
											:name="config.locked ? 'sym_o_lock' : 'sym_o_lock_open'"
											class="q-px-sm"
											:color="config.locked ? 'negative' : 'positive'"
										/>
										<template v-if="config.status == 'not yet'">
											<span class="tw:italic">(belum waktunya)</span>
										</template>
										<template v-if="config.status == 'passed'">
											<span class="tw:italic">(sudah lewat)</span>
										</template>
									</td>
								</tr>
							</tbody>
						</q-markup-table>
					</q-card-section>
				</q-card>
			</q-card-section>
			<q-card-section class="q-pa-sm">
				<q-card bordered flat>
					<CardLoading :showing="loading" />
					<q-card-section
						class="q-pa-sm bg-green-1 text-green-10 flex items-center justify-between tw:font-medium"
					>
						<div>Laporan ke-{{ config.laporan_ke }} ({{ config.bulan_hijri }})</div>
						<div class="api-value">
							<q-btn
								:label="`#${config.id ?? 'id'}`"
								outline
								dense
								no-caps
								class="q-px-sm text-caption"
								:to="`/ugt/laporan/${config.id}`"
							/>
						</div>
					</q-card-section>
					<q-card-section class="q-pa-sm">
						<ul class="tw:list-disc tw:ml-5 tw:space-y-2 tw:marker:text-blue-600 tw:text-[15px]">
							<li>
								Tanggal:
								<span class="api-value">{{ formatDate(laporanGt.created_at, 'dd MMMM yyyy') }}</span>
								|
								<span class="api-value">{{ bacaHijri(masehiToHijri(laporanGt.created_at)) }}</span>
							</li>

							<!-- Diniyah -->
							<ListMengajar
								title="Diniyah"
								:mengajar="laporanGt?.diniyah_mengajar"
								:bisyarah="laporanGt?.diniyah_bisyarah"
							/>

							<!-- Formal -->
							<ListMengajar
								title="Formal"
								:mengajar="laporanGt?.formal_mengajar"
								:bisyarah="laporanGt?.formal_bisyarah"
							/>

							<li>
								Kegiatan Tambahan (non-madrasah)
								<ul class="">
									<li v-for="i in laporanGt.kegiatan" :key="i.id" class="api-value">
										<span class=""> &mdash; {{ i.nama }}</span>
										<span class="text-caption text-italic"> ({{ i.siklus }}) </span>
									</li>
								</ul>
							</li>

							<ListItem :obj-laporan="laporanGt.fasilitas" title="Fasilitas" component="rating" />
							<ListItem :obj-laporan="laporanGt.hubungan" title="Hubungan dengan" component="rating" />
							<ListItem :obj-laporan="laporanGt.absensi" title="Absensi (Ketidakhadiran)" unit="hari" />

							<li>
								Keterangan Tambahan
								<div class="api-value text-caption">&mdash; {{ laporanGt.catatan }}</div>
							</li>
						</ul>
					</q-card-section>
				</q-card>
			</q-card-section>
		</div>
	</CardPage>
</template>
<script setup>
import UgtLaporan from 'src/models/UgtLaporan';
import { formatDate } from 'src/utils/format-date';
import { bacaHijri, masehiToHijri } from 'src/utils/hijri';
import { onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';
import ListMengajar from './ListMengajar.vue';
import ListItem from './ListItem.vue';

const { params } = useRoute();
const gt = ref({});
const laporanGt = ref({});
const laporanPjgt = ref({});
const config = ref({});
const hasLoaded = ref(false);
const loading = ref(false);

async function getLaporan(config_id, gt_id) {
	try {
		loading.value = true;
		const response = await UgtLaporan.getByConfigAndGt(config_id, gt_id);
		if (response) {
			gt.value = response.gt;
			laporanGt.value = response.laporan_gt;
			laporanPjgt.value = response.laporan_pjgt;
			config.value = response.config;
		}
	} finally {
		loading.value = false;
		hasLoaded.value = true;
	}
}

onMounted(async () => {
	if (params.config_id && params.gt_id) {
		await getLaporan(params.config_id, params.gt_id);
	}
});
</script>
<style scoped>
.api-content.is-loaded .api-value {
	animation: api-value-enter 320ms ease-out both;
}

@keyframes api-value-enter {
	from {
		opacity: 0;
		transform: translateY(4px);
		filter: blur(2px);
	}
	to {
		opacity: 1;
		transform: translateY(0);
		filter: blur(0);
	}
}
</style>
