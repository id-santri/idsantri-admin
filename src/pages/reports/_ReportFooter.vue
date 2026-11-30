<template>
	<footer class="footer" v-if="title">
		<p>
			<strong>{{ title }}</strong>
		</p>
		<ul v-if="list?.length">
			<li v-for="item in list" :key="item">{{ item }}</li>
		</ul>
	</footer>
</template>
<script setup>
defineProps({
	title: {
		type: String,
	},
	list: {
		type: Array,
	},
});
</script>
<style scoped>
.footer {
	margin-top: 10pt;
	border-top: 1pt solid black;
}
* {
	font-size: 8pt;
}
p {
	margin: 0;
}
</style>
