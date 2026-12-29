<template>
	<q-card flat bordered class="bg-green-11">
		<CardLoading :showing="loading" />
		<q-card-section class="q-pa-sm">
			<q-markup-table flat dense class="bg-transparent">
				<tbody class="">
					<tr>
						<td class="text-italic text-caption">ID</td>
						<td>{{ config.id }}</td>
						<td class="text-italic text-caption">Laporan</td>
						<td>ke-{{ config.laporan_ke }} ({{ config.bulan_hijri }})</td>
					</tr>
					<tr>
						<td class="text-italic text-caption">Melapor</td>
						<td>
							GT: {{ config.count_gt_lapor }}/{{ config.count_gt }} | PJGT:
							{{ config.count_pjgt_lapor }}/{{ config.count_gt }}
						</td>
						<td class="text-italic text-caption">Status</td>
						<td>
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
	<q-table
		:rows="laporan"
		:columns="columns"
		:loading="loading"
		class="q-mt-sm"
		flat
		bordered
		row-key="gt_id"
		:rows-per-page-options="[10, 25, 50, 100, 0]"
	>
		<template #body-cell-gt_id="props">
			<td class="text-center">
				<q-btn
					:label="props.row.gt_id"
					no-caps
					dense
					outline
					size="sm"
					class="q-px-sm"
					icon="sym_o_info"
					color="positive"
					:to="`/ugt/gt/${props.row.gt_id}`"
				/>
			</td>
		</template>
		<template #body-cell-nama_gt="props">
			<td class="">
				<q-badge :color="props.row.laporan_id__gt ? 'positive' : 'negative'" rounded class="q-mr-sm">
					<q-icon :name="props.row.laporan_id__gt ? 'check' : 'close'" />
				</q-badge>
				{{ props.value }}
			</td>
		</template>
		<template #body-cell-nama_pjgt="props">
			<td class="">
				<q-badge :color="props.row.laporan_id__pjgt ? 'positive' : 'negative'" rounded class="q-mr-sm">
					<q-icon :name="props.row.laporan_id__pjgt ? 'check' : 'close'" />
				</q-badge>
				{{ props.value }}
			</td>
		</template>
		<template #body-cell-is_lapor="props">
			<td class="text-center">
				<!-- <pre>{{ props.value }}</pre> -->
				<q-btn
					no-caps
					dense
					outline
					round
					:glossy="!!props.value"
					:disable="!props.value"
					class="q-px-sm"
					:icon="props.value ? 'info' : 'clear'"
					:color="props.value ? 'info' : 'negative'"
					:to="`/ugt/laporan/${props.row.config_id}/gt/${props.row.gt_id}`"
				/>
			</td>
		</template>
	</q-table>
</template>
<script setup>
import UgtLaporan from 'src/models/UgtLaporan';
import { onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';

const laporan = ref([]);
const config = ref({});
const { params } = useRoute();
const loading = ref(false);

async function getLaporan(config_id) {
	try {
		loading.value = true;
		const response = await UgtLaporan.getAllByConfig(config_id);
		// console.log(response);
		if (response) {
			laporan.value = response.laporan;
			config.value = response.config;
		}
	} finally {
		loading.value = false;
	}
}

onMounted(async () => {
	await getLaporan(params?.config_id);
});

const columns = [
	{ name: 'gt_id', label: 'ID', align: 'center', field: 'gt_id', sortable: false },
	{
		name: 'nama_gt',
		label: 'Nama GT',
		align: 'left',
		field: (row) => `${row.nama} (${row.santri_id})`,
		sortable: false,
	},
	{
		name: 'nama_pjgt',
		label: 'Nama PJGT',
		align: 'left',
		field: (row) => `${row.pjgt_nama} (${row.pjgt_id})`,
		sortable: false,
	},
	{ name: 'wilayah', label: 'Wilayah', align: 'left', field: 'pjgt_wilayah', sortable: true },

	{
		name: 'is_lapor',
		label: '!',
		align: 'center',
		field: (row) => !!row.laporan_id__gt || !!row.laporan_id__pjgt,
		sortable: false,
	},
];
</script>
<style lang=""></style>
