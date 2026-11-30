<template>
	<div class="report-paper">
		<!-- Toolbar preview global: Muncul di layar, otomatis disembunyikan saat cetak -->
		<div class="no-print preview-toolbar">
			<span>{{ title }}</span>
			<button @click="triggerPrint">
				<q-icon name="sym_o_print" class="q-mr-sm" />
				<span class="tw:font-light"> Cetak / Simpan PDF </span>
			</button>
		</div>

		<!-- Lembar kertas fisik -->
		<main class="sheet">
			<router-view />
		</main>
	</div>
</template>

<script setup>
import { provide, ref } from 'vue';

const title = ref('ID Santri');
provide('setTitle', (val) => (title.value = val));

function triggerPrint() {
	window.print();
}
</script>

<style>
/* Aturan ukuran kertas fisik */
@page {
	size: A4 portrait;
	margin-left: 15mm;
	margin-right: 15mm;
	margin-top: 5mm;
	margin-bottom: 5mm;
}

/* Background preview di browser */
.report-paper {
	background-color: #f0f0f0;
	min-height: 100vh;
	padding: 20px;
	/* font-family: Arial, sans-serif; */
	color: #1a1a1a;
	box-sizing: border-box;
}

/* Lembar A4 di layar preview */
.sheet {
	background: white;
	width: 210mm;
	min-height: 297mm;
	box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);
	box-sizing: border-box;

	margin: 0 auto;
	padding-left: 15mm;
	padding-right: 15mm;
	padding-top: 5mm;
	padding-bottom: 5mm;
}

/* Toolbar navigasi atas */
.preview-toolbar {
	width: 210mm;
	margin: 0 auto 15px auto;
	display: flex;
	justify-content: space-between;
	align-items: center;
	background: #333;
	color: white;
	padding: 10px 15px;
	border-radius: 4px;
	box-sizing: border-box;
}

.preview-toolbar button {
	background: #2563eb;
	color: white;
	border: none;
	padding: 6px 14px;
	border-radius: 4px;
	cursor: pointer;
	font-weight: 500;
}

.preview-toolbar button:hover {
	background: #1d4ed8;
}

/* PENGATURAN MODE CETAK / PDF (Mencegah halaman kedua kosong) */
@media print {
	html,
	body {
		height: auto !important;
		margin: 0 !important;
		padding: 0 !important;
		background: transparent !important;
	}

	.no-print {
		display: none !important;
	}

	.report-paper {
		background: transparent !important;
		padding: 0 !important;
		min-height: auto !important;
		height: auto !important;
	}

	.sheet {
		width: 100% !important;
		min-height: auto !important;
		height: auto !important;
		margin: 0 !important;
		padding: 0 !important; /* Margin halaman diserahkan sepenuhnya ke @page */
		box-shadow: none !important;
		border: none !important;
	}

	tr {
		page-break-inside: avoid;
	}
}
</style>
