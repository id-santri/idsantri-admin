<template>
	<CardPage>
		<CardHeader title="Laporan Guru Tugas" :show-reload="true" @on-reload="getLaporan"> </CardHeader>
		<div class="api-content">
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
									<td class="text-caption text-italic">Status Laporan</td>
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
								<tr>
									<td class="text-caption text-italic">Nama PJGT</td>
									<td>
										<RouterLink class="tw:underline" :to="`/ugt/pjgt/${gt.pjgt_id}`">
											{{ gt.pjgt_nama }} ({{ gt.pjgt_wilayah }})
										</RouterLink>
									</td>
									<td class="text-caption text-italic">Laporan ke</td>
									<td>
										<strong>{{ config.laporan_ke }}</strong> ({{ config.bulan_hijri }})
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
						<q-markup-table class="text-left" flat>
							<thead>
								<tr>
									<th>Label</th>
									<th>GT</th>
									<th>PJGT</th>
								</tr>
							</thead>
							<tbody>
								<template
									v-for="item in laporanMap.filter((i) => i.name === 'created_at')"
									:key="item?.name"
								>
									<tr v-if="item">
										<td>{{ item.label }}</td>
										<td>
											<ListTanggal :tanggal="item.l_gt" />
										</td>
										<td>
											<ListTanggal :tanggal="item.l_pjgt" />
										</td>
									</tr>
								</template>

								<template v-if="!matchPjgt">
									<tr
										v-for="item in laporanMap.filter((i) => i.name === 'pjgt')"
										:key="item?.name"
										class="bg-red-1 text-red-10"
									>
										<td>{{ item.label }}</td>
										<td>
											<RouterLink
												class="tw:underline"
												v-if="item?.l_gt"
												:to="`/ugt/pjgt/${item?.l_gt?.id}`"
											>
												{{ item.l_gt?.nama }} ({{ item.l_gt?.wilayah }})
											</RouterLink>
										</td>
										<td>
											<RouterLink
												class="tw:underline"
												v-if="item?.l_pjgt"
												:to="`/ugt/pjgt/${item?.l_pjgt?.id}`"
											>
												{{ item.l_pjgt?.nama }} ({{ item.l_pjgt?.wilayah }})
											</RouterLink>
										</td>
									</tr>
								</template>

								<tr>
									<td>Diniyah</td>
									<td>
										<ListMengajar
											title="Diniyah"
											:mengajar="laporanMap.find((i) => i.name === 'diniyah_mengajar')?.l_gt"
											:bisyarah="laporanMap.find((i) => i.name === 'diniyah_bisyarah')?.l_gt"
										/>
									</td>
									<td>
										<ListMengajar
											title="Diniyah"
											:mengajar="laporanMap.find((i) => i.name === 'diniyah_mengajar')?.l_pjgt"
											:bisyarah="laporanMap.find((i) => i.name === 'diniyah_bisyarah')?.l_pjgt"
										/>
									</td>
								</tr>

								<tr>
									<td>Formal</td>
									<td>
										<ListMengajar
											title="Diniyah"
											:mengajar="laporanMap.find((i) => i.name === 'formal_mengajar')?.l_gt"
											:bisyarah="laporanMap.find((i) => i.name === 'formal_bisyarah')?.l_gt"
										/>
									</td>
									<td>
										<ListMengajar
											title="Diniyah"
											:mengajar="laporanMap.find((i) => i.name === 'formal_mengajar')?.l_pjgt"
											:bisyarah="laporanMap.find((i) => i.name === 'formal_bisyarah')?.l_pjgt"
										/>
									</td>
								</tr>
								<template
									v-for="item in laporanMap.filter((i) => i.name === 'kegiatan')"
									:key="item?.name"
								>
									<tr v-if="item">
										<td>{{ item.label }}</td>
										<td>
											<ListKegiatan :kegiatan="item.l_gt" />
										</td>
										<td>
											<ListKegiatan :kegiatan="item.l_pjgt" />
										</td>
									</tr>
								</template>
								<template
									v-for="item in laporanMap.filter((i) => i.name === 'fasilitas')"
									:key="item?.name"
								>
									<tr v-if="item">
										<td>{{ item.label }}</td>
										<td>
											<ListItem :data="item.l_gt" component="rating" />
										</td>
										<td>
											<ListItem :data="item.l_pjgt" component="rating" />
										</td>
									</tr>
								</template>
								<template
									v-for="item in laporanMap.filter((i) => i.name === 'hubungan')"
									:key="item?.name"
								>
									<tr v-if="item">
										<td>{{ item.label }}</td>
										<td>
											<ListItem :data="item.l_gt" component="rating" />
										</td>
										<td>
											<ListItem :data="item.l_pjgt" component="rating" />
										</td>
									</tr>
								</template>
								<template
									v-for="item in laporanMap.filter((i) => i.name === 'kepribadian')"
									:key="item?.name"
								>
									<tr v-if="item">
										<td>{{ item.label }}</td>
										<td>
											<ListItem :data="item.l_gt" component="rating" />
										</td>
										<td>
											<ListItem :data="item.l_pjgt" component="rating" />
										</td>
									</tr>
								</template>
								<template
									v-for="item in laporanMap.filter((i) => i.name === 'absensi')"
									:key="item?.name"
								>
									<tr v-if="item">
										<td>{{ item.label }}</td>
										<td>
											<ListItem :data="item.l_gt" unit="hari" />
										</td>
										<td>
											<ListItem :data="item.l_pjgt" unit="hari" />
										</td>
									</tr>
								</template>
								<template
									v-for="item in laporanMap.filter((i) => i.name === 'catatan')"
									:key="item?.name"
								>
									<tr v-if="item">
										<td>{{ item.label }}</td>
										<td>
											<span class="text-caption tw:text-wrap"> {{ item.l_gt || '-' }}</span>
										</td>
										<td class="">
											<span class="text-caption tw:text-wrap">{{ item.l_pjgt || '-' }}</span>
										</td>
									</tr>
								</template>
							</tbody>
						</q-markup-table>
					</q-card-section>
				</q-card>
			</q-card-section>
		</div>
		<!-- <pre
			>{{ laporanMap }}
</pre> -->
		<!-- match {{ matchPjgt }} -->
	</CardPage>
</template>
<script setup>
import UgtLaporan from 'src/models/UgtLaporan';
import { computed, onMounted, ref, unref } from 'vue';
import { useRoute } from 'vue-router';
import ListMengajar from './ListMengajar.vue';
import ListItem from './ListItem.vue';
import ListTanggal from './ListTanggal.vue';
import ListKegiatan from './ListKegiatan.vue';
import { notifyWarning } from 'src/utils/notify';

const { params } = useRoute();
const gt = ref({});
const laporanGt = ref({});
const laporanPjgt = ref({});
const config = ref({});
const loading = ref(false);

// false hanya jika keduanya ada dan tidak sama
const matchPjgt = computed(
	() => !(laporanGt.value && laporanPjgt.value) || laporanGt.value.pjgt?.id == laporanPjgt.value.pjgt?.id,
);

async function getLaporan() {
	if (!params.config_id || !params.gt_id) {
		notifyWarning('parameter tidak sesuai');
		return;
	}

	try {
		loading.value = true;
		const response = await UgtLaporan.getByConfigAndGt(params.config_id, params.gt_id);
		if (response) {
			gt.value = response.gt;
			laporanGt.value = response.laporan_gt;
			laporanPjgt.value = response.laporan_pjgt;
			config.value = response.config;
		}
	} finally {
		loading.value = false;
	}
}

onMounted(async () => {
	await getLaporan();
});

const keys = [
	{ label: 'ID', key: 'id' },
	{ label: 'Tanggal', key: 'created_at' },
	{ label: 'Config ID', key: 'config_id' },
	{ label: 'Pemilik', key: 'owner' },
	{ label: 'ID GT', key: 'gt_id' },
	{ label: 'ID PJGT', key: 'pjgt_id' },
	{ label: 'Mengajar Diniyah', key: 'diniyah_mengajar' },
	{ label: 'Bisyarah Diniyah', key: 'diniyah_bisyarah' },
	{ label: 'Mengajar Formal', key: 'formal_mengajar' },
	{ label: 'Bisyarah Formal', key: 'formal_bisyarah' },
	{ label: 'Kegiatan (Non Madrasah)', key: 'kegiatan' },
	{ label: 'Fasilitas', key: 'fasilitas' },
	{ label: 'Hubungan', key: 'hubungan' },
	{ label: 'Absensi', key: 'absensi' },
	{ label: 'Kepribadian', key: 'kepribadian' },
	{ label: 'Catatan', key: 'catatan' },
	{ label: 'Terkunci', key: 'locked' },
	{ label: 'PJGT', key: 'pjgt' },
];

const laporanMap = computed(() => {
	const gt = unref(laporanGt) ?? {};
	const pjgt = unref(laporanPjgt) ?? {};

	return keys.map(({ label, key }) => ({
		name: key,
		label,
		l_gt: gt[key] ?? null,
		l_pjgt: pjgt[key] ?? null,
	}));
});
</script>
<style scoped>
.q-table thead tr,
.q-table tbody td {
	height: auto;
	vertical-align: top;
}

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
