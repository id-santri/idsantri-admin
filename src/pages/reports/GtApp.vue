<template>
	<div>
		<ReportHeader />

		<div class="tw:border tw:rounded-md tw:border-slate-400 tw:bg-white tw:p-5">
			<!-- Status Loading saat fetch API -->
			<div v-if="loading" class="no-print text-center q-pa-md">Memuat data GT...</div>
			<!-- Isi Laporan -->
			<div v-else>
				<h1>Aplikasi Guru Tugas</h1>
				<p class="tw:mb-3 tw:text-base tw:font-bold tw:text-slate-900">Panduan</p>
				<ol
					class="tw:list-decimal tw:list-outside tw:space-y-2 tw:pl-5 tw:text-sm tw:leading-relaxed tw:text-slate-700"
				>
					<li>
						Kunjungi
						<code>
							<a
								href="https://gt.syaichona.id"
								class="tw:font-bold tw:tracking-wide tw:underline tw:underline-offset-4"
								>https://gt.syaichona.id</a
							>
						</code>
					</li>
					<li>
						Masuk ke halaman <span class="tw:font-semibold tw:text-slate-900">Daftar / Registrasi</span>
					</li>
					<li>
						Gunakan data berikut untuk mendaftar:
						<ul
							class="tw:mt-2 tw:list-disc tw:list-outside tw:space-y-1.5 tw:rounded-md tw:border tw:border-slate-200 tw:p-3 tw:pl-8 tw:text-slate-700"
						>
							<li>
								GT ID:
								<code
									class="tw:rounded tw:tracking-widest tw:font-semibold tw:bg-white tw:border tw:border-slate-200 tw:px-1.5 tw:py-0.5 tw:font-mono tw:text-[13px] tw:text-slate-900"
									>{{ gt.id }}</code
								>
							</li>
							<li>
								Token/OTP:
								<code
									class="tw:rounded tw:tracking-widest tw:font-semibold tw:bg-white tw:border tw:border-slate-200 tw:px-1.5 tw:py-0.5 tw:font-mono tw:text-[13px] tw:text-slate-900"
									>{{ gt.otp }}</code
								>
							</li>
							<li>Email: <span class="tw:italic tw:text-slate-500">(masukkan email aktif kamu)</span></li>
						</ul>
					</li>
					<li>Jika sukses, masuk halaman login</li>
					<li>Masukkan email yang telah didaftarkan untuk mendapatkan OTP</li>
					<li>Cek email untuk melihat OTP</li>
					<li>Masukkan code OTP</li>
				</ol>
			</div>
		</div>

		<ReportFooter title="" />
	</div>
</template>

<script setup>
import { ref, onMounted, nextTick, inject } from 'vue';
import { useRoute } from 'vue-router';
import ReportHeader from './_ReportHeader.vue';
import ReportFooter from './_ReportFooter.vue';
import UgtGt from 'src/models/UgtGt.js';

const route = useRoute();
const loading = ref(true);
const gt = ref({});

const setTitle = inject('setTitle');
onMounted(() => setTitle('GT App'));

onMounted(async () => {
	// Jika URL dibuka dengan query ?autoprint=true
	if (route.query.autoprint === 'true') {
		await nextTick();
		setTimeout(() => {
			window.print();
		}, 500);
	}
});

onMounted(async () => {
	const gtId = route?.params?.id;
	if (!gtId) return;
	await getData(gtId);
});

async function getData(id) {
	try {
		loading.value = true;
		const data = await UgtGt.getById({ id });
		if (data) {
			gt.value = data.gt;
		}
	} finally {
		loading.value = false;
	}
}
</script>

<style scoped>
h1 {
	font-size: 14pt;
	font-weight: 500;
	text-align: center;
	line-height: normal;
	margin-bottom: 10pt;
}
</style>
