import ApiCrud from './ApiCrud.js';

class UgtLaporan extends ApiCrud {
	constructor() {
		super('ugt/laporan');
	}

	async gt(gtId) {
		const resData = await this._apiGet({
			endPoint: `${this._path}/gt/${gtId}`,
			params: { owner: 'gt' },
		});

		return resData.data;
	}

	async pjgtByGt(gtId) {
		const resData = await this._apiGet({
			endPoint: `${this._path}/gt/${gtId}`,
			params: { owner: 'pjgt' },
		});

		return resData.data;
	}

	async pjgt(pjgtId, th_ajaran_h) {
		const resData = await this._apiGet({
			endPoint: `${this._path}/pjgt/${pjgtId}`,
			params: { th_ajaran_h },
		});

		return resData.data;
	}

	async getByConfigAndGt(config_id, gt_id) {
		const resData = await this._apiGet({
			endPoint: `${this._path}/config/${config_id}/gt/${gt_id}`,
		});

		return resData.data;
	}

	async getAllByConfig(config_id) {
		return this.getAll({ params: { config_id } });
	}
}
export default new UgtLaporan();
