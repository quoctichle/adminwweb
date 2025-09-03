export default defineNuxtRouteMiddleware((to, from) => {
  // Chỉ kiểm tra phía client, nhưng luôn chuyển hướng nếu chưa đăng nhập
  if (process.client) {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    if (!isLoggedIn && to.path !== '/login') {
      return navigateTo('/login');
    }
    if (isLoggedIn && to.path === '/login') {
      return navigateTo('/home');
    }
  }
  // SSR: nếu chưa đăng nhập và không phải /login thì chuyển hướng về /login
  if (process.server && to.path !== '/login') {
    return navigateTo('/login');
  }
});
