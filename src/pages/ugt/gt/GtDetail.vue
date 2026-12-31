<template>
	<CardPage>
		<CardHeader title="Data Guru Tugas" @on-reload="loadData" />
		<q-card-section
			class="tw:flex tw:flex-col tw:sm:flex-row tw:sm:justify-between tw:gap-2 q-pa-sm"
			style="max-width: 1200px"
		>
			<!-- GT -->
			<q-card class="tw:w-full" flat bordered>
				<q-card-section class="bg-green-7 no-padding tw:h-12">
					<q-toolbar class="">
						<q-toolbar-title class="text-subtitle1 text-green-11"> Identitas GT </q-toolbar-title>
						<q-btn
							:disable="loading"
							dense
							class="q-px-md q-mr-sm text-green-10"
							label="Edit"
							no-caps=""
							icon="edit"
							color="green-2"
							@click="crudShow = true"
						/>
						<DropDown
							:gt="gt"
							:disable="loading"
							@download-surat-tugas="downloadSuratTugas"
							@view-surat-tugas="viewSuratTugas"
							@download-sertifikat="downloadSertifikat"
							@view-sertifikat="viewSertifikat"
						/>
					</q-toolbar>
				</q-card-section>
				<SectionGt :gt="gt" :loading="loading" :loading-otp="loadingOtp" @create-otp="recreateOtp" />
			</q-card>

			<!-- TABS -->
			<q-card class="tw:w-full" flat bordered>
				<q-tabs
					no-caps
					class="bg-green-7 text-green-11 tw:h-12"
					active-bg-color="green-9"
					indicator-color="green-14"
					v-model="tab"
				>
					<q-route-tab name="pjgt" :to="{ query: { tab: 'pjgt' } }" exact replace label="PJGT" />
					<q-route-tab
						name="laporan-gt"
						:to="{ query: { tab: 'laporan-gt' } }"
						exact
						replace
						label="Laporan GT"
					/>
					<q-route-tab
						name="laporan-pjgt"
						:to="{ query: { tab: 'laporan-pjgt' } }"
						exact
						replace
						label="Laporan PJGT"
					/>
				</q-tabs>
				<q-card-section class="q-pa-sm">
					<q-tab-panels v-model="tab" animated>
						<q-tab-panel name="pjgt" class="no-padding">
							<TabPjgt :gt="gt" :loading="loading" />
						</q-tab-panel>

						<q-tab-panel name="laporan-gt" class="no-padding">
							<TabLaporan :gt-id="id" owner="gt" />
						</q-tab-panel>
						<q-tab-panel name="laporan-pjgt" class="no-padding">
							<TabLaporan :gt-id="id" owner="pjgt" />
						</q-tab-panel>
					</q-tab-panels>
				</q-card-section>
			</q-card>
		</q-card-section>

		<q-dialog persistent="" v-model="crudShow">
			<UgtGtForm :data="gt" @success-submit="loadData()" @success-delete="$router.go(-1)" />
		</q-dialog>
		<q-dialog v-model="showViewer">
			<ReportViewer :url="urlReport" />
		</q-dialog>
		<!-- <pre>{{ gt }}</pre> -->
		<!-- <SuratTugas /> -->
	</CardPage>
</template>
<script setup>
import { onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';
import UgtGtForm from 'src/components/forms/UgtGtForm.vue';
import ReportViewer from 'src/components/ReportViewer.vue';
import UgtGt from 'src/models/UgtGt';
import DownloadFile from 'src/models/DownloadFile';
import { useRouteQuery } from '@vueuse/router';
import TabPjgt from './TabPjgt.vue';
import TabLaporan from './TabLaporan.vue';
import SectionGt from './SectionGt.vue';
import DropDown from './DropDown.vue';

const route = useRoute();
const id = route.params.id;
const loading = ref(false);
const loadingOtp = ref(false);
const gt = ref({});
const crudShow = ref(false);
const urlReport = ref('');
const tab = useRouteQuery('tab', null);

const recreateOtp = async () => {
	try {
		loadingOtp.value = true;
		const res = await UgtGt.createOtp(id);
		if (res) {
			gt.value = { ...gt.value, ...res.gt };
		}
	} finally {
		loadingOtp.value = false;
	}
};

async function loadData() {
	try {
		loading.value = true;
		const data = await UgtGt.getById({ id, notifySuccess: true });
		if (data) {
			gt.value = data.gt;
		}
	} catch (_err) {
		// console.error(_err);
		console.log('error get gt');
	} finally {
		loading.value = false;
	}
}

onMounted(async () => {
	if (!tab.value) {
		tab.value = 'pjgt';
	}
	await loadData();
});

const showViewer = ref(false);
async function viewSuratTugas() {
	urlReport.value = `reports/ugt/surat-tugas/view?id=${gt.value.id}`;
	showViewer.value = true;
}

async function viewSertifikat() {
	urlReport.value = `reports/ugt/sertifikat/view?id=${gt.value.id}`;
	showViewer.value = true;
}

async function downloadSuratTugas() {
	try {
		loading.value = true;
		await DownloadFile.GtSuratTugas(gt.value.id, 'gt-surat-tugas-' + gt.value.id + '.pdf');
	} catch (error) {
		console.error('Error downloading surat tugas:', error);
	} finally {
		loading.value = false;
	}
}

async function downloadSertifikat() {
	try {
		loading.value = true;
		await DownloadFile.GtSertifikat(gt.value.id, 'gt-sertifikat-' + gt.value.id + '.pdf');
	} catch (error) {
		console.error('Error downloading sertifikat:', error);
	} finally {
		loading.value = false;
	}
}
</script>
<style scoped>
td {
	white-space: normal;
	word-wrap: break-word;
}
</style>
