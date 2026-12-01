<template>
	<div>
		<header class="flex items-center justify-start tw:gap-x-2">
			<div class="" style="height: 2cm; width: 2cm; overflow: hidden">
				<img
					class="tw:h-full tw:w-full tw:scale-150 tw:object-cover tw:object-center"
					src="./../../assets/logo-square.png"
				/>
			</div>
			<div class="">
				<p class="tw:font-semibold tw:uppercase tw:tracking-wide">
					{{ profile?.pesantren ? profile.pesantren[0] : config.INS_DESC }}
				</p>
				<p class="tw:text-3xl tw:font-light tw:h-7 tw:leading-7">
					{{ profile?.pesantren ? profile.pesantren[1] : config.INS_NAME }}
				</p>
				<p class="tw:text-sm tw:font-light">
					{{ profile?.alamat ? `${profile.alamat[0]} ${profile.alamat[1]}` : '-' }}
				</p>
			</div>
		</header>
		<!-- <pre>{{ profile }}</pre> -->
		<hr class="tw:mb-2 tw:mt-1 tw:border-t tw:border-black/50" />
	</div>
</template>
<script setup>
const profile = ref({});
async function getProfile() {
	ConfigApp.getProfile().then((r) => {
		// console.log(r);
		profile.value = r.profiles;
	});
}
onBeforeMount(() => getProfile());
import config from 'src/config';
import ConfigApp from 'src/models/ConfigApp';
import { onBeforeMount, ref } from 'vue';
</script>
<style scoped>
p {
	margin: 0;
}
</style>
