import ApiCrud from './ApiCrud.js';

class UgtLaporan extends ApiCrud {
	constructor() {
		super('ugt/laporan');
	}

	async getAllByGt(gt_id) {
		return this.getAll({ params: { gt_id } });
	}

	async getAllByConfig(config_id) {
		return this.getAll({ params: { config_id } });
	}
}
export default new UgtLaporan();
