<template>
	<div>
		<ReportHeader />

		<div class="tw:border tw:rounded-md tw:border-slate-400 tw:bg-white tw:overflow-clip">
			<!-- Status Loading saat fetch API -->
			<!-- Isi Laporan -->
			<div class="tw:py-3 tw:bg-gray-300/75">
				<h1 class="" style="margin: 0">Aplikasi Guru Tugas</h1>
			</div>
			<div v-if="loading" class="text-center q-pa-md tw:p-4">Memuat data GT...</div>
			<div v-else class="tw:p-4 tw:flex tw:flex-col tw:gap-y-4">
				<!-- DATA -->
				<div>
					<p class="tw:mb-3 tw:text-base tw:text-slate-900 tw:font-semibold">Data Diri</p>
					<q-markup-table class="tw:w-full tw:table-fixed" bordered flat dense>
						<tbody>
							<tr>
								<td class="label">ID</td>
								<td>{{ gt.id }}</td>
								<td class="label">Tahun Ajaran</td>
								<td>{{ gt.th_ajaran_h }} | {{ gt.th_ajaran_m }}</td>
							</tr>
							<tr>
								<td class="label">Nama</td>
								<td>
									{{ gt.nama }}
								</td>
								<td class="label">Nama PJGT</td>
								<td>{{ gt.pjgt_nama }}</td>
							</tr>
							<tr>
								<td class="label">Bertugas di</td>
								<td colspan="3" class="">
									{{ gt.pjgt_jenis_lembaga }} {{ gt.pjgt_nama_lembaga }} ({{ gt.pjgt_alamat_pendek }})
								</td>
							</tr>
						</tbody>
					</q-markup-table>
				</div>

				<!-- Registrasi-->
				<div class="">
					<p class="tw:mb-3 tw:text-base tw:text-slate-900 tw:font-semibold">Panduan Registrasi</p>
					<ol
						class="tw:list-decimal tw:list-outside tw:space-y-2 tw:pl-5 tw:text-sm tw:leading-relaxed tw:text-slate-700"
					>
						<li>
							Kunjungi
							<code class="tw:font-bold tw:tracking-wide tw:underline tw:underline-offset-4">
								<span>{{ config.GT_APP_URL }}</span>
							</code>
							melalui browser
						</li>
						<li>
							Masuk ke halaman
							<span class="tw:font-semibold tw:text-slate-900">Daftar / Registrasi</span>
						</li>
						<li class="">
							Gunakan data berikut untuk mendaftar:
							<ul
								class="tw:flex tw:items-center tw:justify-between tw:mt-2 tw:list-disc tw:list-outside tw:space-y-1.5 tw:rounded-md tw:border tw:border-slate-200 tw:p-3 tw:pl-8 tw:text-slate-700"
							>
								<div>
									<li>
										GT ID:
										<code
											class="tw:rounded tw:tracking-wider tw:font-semibold tw:bg-white tw:border tw:border-slate-200 tw:px-1.5 tw:py-0.5 tw:font-mono tw:text-[13px] tw:text-slate-900"
											>{{
												gt?.id
													? gt.id
															.toString()
															.replace(/(.{4})/g, '$1 ')
															.trim()
													: ''
											}}</code
										>
									</li>
									<li>
										Token/OTP:
										<code
											class="tw:rounded tw:tracking-widest tw:font-semibold tw:bg-white tw:border tw:border-slate-200 tw:px-1.5 tw:py-0.5 tw:font-mono tw:text-[13px] tw:text-slate-900"
											>{{ gt.otp }}</code
										>
										<em class="tw:text-gray-600 tw:ml-2">(kode ini hanya sekali pakai)</em>
									</li>
									<li>
										Email:
										<em class="tw:text-gray-600">(masukkan email aktif kamu)</em>
									</li>
								</div>
								<img :src="qrcode" alt="QR Code" style="width: 2.5cm" />
							</ul>
						</li>
						<li>Jika sukses, masuk halaman login</li>
					</ol>
				</div>

				<!-- Login -->
				<div class="">
					<p class="tw:mb-3 tw:text-base tw:text-slate-900 tw:font-semibold">Panduan Login</p>
					<ol
						class="tw:list-decimal tw:list-outside tw:space-y-2 tw:pl-5 tw:text-sm tw:leading-relaxed tw:text-slate-700"
					>
						<li>
							Kunjungi
							<code class="tw:font-bold tw:tracking-wide tw:underline tw:underline-offset-4">
								<span>{{ config.GT_APP_URL }}</span>
							</code>
							melalui browser
						</li>
						<li>Masuk ke halaman <span class="tw:font-semibold tw:text-slate-900">Login</span></li>
						<li>Masukkan email yang telah didaftarkan untuk mendapatkan OTP</li>
						<li>
							Cek email untuk melihat OTP
							<span class="tw:italic tw:text-gray-600">
								(mungkin kamu harus menunggu beberapa saat jika email belum muncul atau cari di folder
								spam)
							</span>
						</li>
						<li>Masukkan kode OTP yang didapat dari email</li>
					</ol>
				</div>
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
import config from 'src/config';
import { useQRCode } from '@vueuse/integrations/useQRCode';

const route = useRoute();
const loading = ref(true);
const gt = ref({});
const qrcode = useQRCode(config.GT_APP_URL + '/register', { margin: 1 });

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
p {
	margin: 0;
}
table td {
	white-space: normal !important; /* matikan nowrap */
	word-wrap: break-word;
	word-break: break-word;
	vertical-align: top;
}

.label {
	font-style: italic;
	font-weight: 300;
	width: min-content;
}
</style>
