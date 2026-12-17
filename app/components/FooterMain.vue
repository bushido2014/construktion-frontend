<template>
  <footer class="footer">
    <div class="container">
    <div class="footer__content">
      <div class="footer__logo">
        <NuxtLink to="/" class="footer__logo-link">
          <img src="/logo-request.png" alt="logo">
        </NuxtLink>
      </div>
      
    </div>
    <div class="footer__bottom">
        <span>Copyright © {{ new Date().getFullYear() }} Construktion X | Designed by</span>
        <NuxtLink
  to="https://brixtemplates.com/"
  target="_blank"
  rel="noopener noreferrer"
  class="footer__link"
>
  BRIX Templates
</NuxtLink>
      </div>
    </div>
  </footer>
</template>

<style lang="css" scoped>
.footer {
  background-color: var(--color-primary);
  color: var(--neutral-100);
  padding-block: 20px;
}
.footer__logo a img {
  display: block;
  margin: 0 auto;
}
.footer__content {
  padding-block: 20px;
}
.footer__bottom {
    border-top: 1px solid var(--neutral-600);
  text-align: center;
  padding-block: 20px;
}
</style>
