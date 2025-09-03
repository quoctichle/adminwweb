export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.hook('page:finish', () => {
    if (process.client && window.location.pathname === '/login' && localStorage.getItem('isLoggedIn') === 'true') {
      window.location.href = '/'
    }
  })
})
