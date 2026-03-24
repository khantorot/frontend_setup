// https://github.com/vituum/vituum/issues/23
const hmr = () => ({
  name: 'custom-hmr',
  enforce: 'post',
  handleHotUpdate({ file, server }) {
    if (file.endsWith('.html')) {
      server.ws.send({
        type: 'full-reload',
        path: '*'
      })
    }
  }
})

export default hmr
