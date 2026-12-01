<template>
	<q-btn-dropdown
		color="green-11"
		outline
		label="File"
		class="q-px-sm"
		dense
		no-caps
		aria-haspopup="menu"
		icon="print"
	>
		<q-list role="menu">
			<q-item v-close-popup @click="$emit('viewSuratTugas')" clickable dense>
				<q-item-section avatar>
					<q-avatar icon="print" color="" text-color="green-10" />
				</q-item-section>
				<q-item-section>
					<q-item-label>Surat Tugas</q-item-label>
				</q-item-section>
			</q-item>
			<q-item v-close-popup @click="$emit('downloadSuratTugas')" clickable dense>
				<q-item-section avatar>
					<q-avatar icon="download" color="" text-color="green-10" />
				</q-item-section>
				<q-item-section>
					<q-item-label>Surat Tugas</q-item-label>
				</q-item-section>
			</q-item>
			<q-separator />
			<!-- <q-btn color="primary" icon="print" label="App" :to="`/print/gt/${id}/app`" target="_blank" /> -->

			<q-item v-close-popup :to="`/print/gt/${gt.id}/app`" target="_blank" clickable dense>
				<q-item-section avatar>
					<q-avatar icon="print" color="" text-color="green-10" />
				</q-item-section>
				<q-item-section>
					<q-item-label>Petunjuk App GT</q-item-label>
				</q-item-section>
			</q-item>
			<q-separator />
			<q-item v-close-popup @click="$emit('viewSertifikat')" clickable dense>
				<q-item-section avatar>
					<q-avatar icon="print" color="" text-color="green-10" />
				</q-item-section>
				<q-item-section>
					<q-item-label>Sertifikat</q-item-label>
				</q-item-section>
			</q-item>
			<q-item v-close-popup @click="$emit('downloadSertifikat')" clickable dense>
				<q-item-section avatar>
					<q-avatar icon="download" color="" text-color="green-10" />
				</q-item-section>
				<q-item-section>
					<q-item-label>Sertifikat</q-item-label>
				</q-item-section>
			</q-item>
		</q-list>
	</q-btn-dropdown>
</template>
<script setup>
defineProps({
	gt: { type: Object },
});
</script>
<style lang=""></style>
