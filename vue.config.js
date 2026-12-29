module.exports = {
	configureWebpack: {
		resolve: {
			alias: {
				'assets': '@/assets',
				'common': '@/common',
				'components': '@/components',
				'network': '@/network',
				'views': '@/views'
			}
		}
	},
	devServer: {
		host: '0.0.0.0',
		port: 3000,
		disableHostCheck: true,
		hot: false,
		liveReload: false
	}
}