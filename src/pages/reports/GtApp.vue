<template>
	<div>
		<ReportHeader />
		<!-- Status Loading saat fetch API -->
		<div v-if="loading" class="no-print text-center q-pa-md">Memuat data laporan...</div>

		<!-- Isi Laporan -->
		<div v-else>
			<table class="report-table">
				<thead>
					<tr>
						<th style="width: 50px">No</th>
						<th>Deskripsi Barang</th>
						<th style="width: 80px; text-align: center">Qty</th>
						<th style="width: 120px; text-align: right">Harga</th>
						<th style="width: 140px; text-align: right">Subtotal</th>
					</tr>
				</thead>
				<tbody>
					<tr v-for="(item, idx) in reportData.items" :key="idx">
						<td>{{ idx + 1 }}</td>
						<td>{{ item.name }}</td>
						<td style="text-align: center">{{ item.qty }}</td>
						<td style="text-align: right">{{ item.price }}</td>
						<td style="text-align: right">{{ item.qty * item.price }}</td>
					</tr>
				</tbody>
			</table>
		</div>

		<ReportFooter />
	</div>
</template>

<script setup>
import { ref, onMounted, nextTick, inject } from 'vue';
import { useRoute } from 'vue-router';
import ReportHeader from './_ReportHeader.vue';
import ReportFooter from './_ReportFooter.vue';

const route = useRoute();
const loading = ref(true);
const reportData = ref({});

const setTitle = inject('setTitle');
onMounted(() => setTitle('GT App'));

onMounted(async () => {
	const docId = route.params.id;

	try {
		// Ambil data API
		reportData.value = {
			id: docId,
			date: '28 November 2026',
			items: [
				{ name: 'Paket Langganan Server Cloud', qty: 1, price: 1500000 },
				{ name: 'Setup SSL Certificate & Domain', qty: 2, price: 250000 },
			],
		};
	} finally {
		loading.value = false;
	}

	// Jika URL dibuka dengan query ?autoprint=true
	if (route.query.autoprint === 'true') {
		await nextTick();
		setTimeout(() => {
			window.print();
		}, 500);
	}
});
</script>

<style scoped>
/* Styling khusus dokumen ini saja */

.report-table {
	width: 100%;
	border-collapse: collapse;
	margin-bottom: 30px;
}

.report-table th,
.report-table td {
	border: 1px solid #ccc;
	padding: 8px 12px;
}

.report-table th {
	background-color: #f8f9fa;
}
</style>
