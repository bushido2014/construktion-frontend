<template>
  <header class="main-header" @keydown.esc="isMenuOpen = false">
    <div class="container header__inner flex justify-between items-center">
      <div class="header__left flex items-center gap-24">
    <NuxtLink class="logo-link" to="/">
      <img src="/logo.svg" alt="Logo" class="logo-img">
    </NuxtLink>
    
  <nav class="main-nav" aria-label="Main">
    <ul class="main-menu">
      <li v-for="item in items" :key="item.to">

        <NuxtLink class="menu-link" :to="item.to">{{ item.label }}</NuxtLink>

      </li>
    </ul>
  </nav>
      </div>
      <div class="header__right flex items-center gap-24">
        <div class="header__socials flex gap-24">
          <NuxtLink to="https://www.facebook.com/"><Icon name="fa6-brands:facebook-f" /></NuxtLink>
          <NuxtLink to="https://www.pinterest.com/"><Icon name="fa7-brands:pinterest" /></NuxtLink>
          <NuxtLink to="https://www.linkedin.com/"><Icon name="fa6-brands:linkedin-in" /></NuxtLink>
          <NuxtLink to="https://www.instagram.com/"><Icon name="fa6-brands:instagram" /></NuxtLink>
        </div>
        <NuxtLink  class="btn btn-small btn-white flex gap-12 items-center" 
          to="/request-a-quote"><span>Get a Quote</span>
          <Icon name="fa7-solid:arrow-right" />
        </NuxtLink>
         <!-- Mobile toggle -->
        <div
  class="menu-toggle"
  :class="{ active: isMenuOpen }"
  :aria-expanded="isMenuOpen"
  aria-controls="mobile-navigation"
  :aria-label="isMenuOpen ? 'Close menu' : 'Open menu'"
  @click="isMenuOpen = !isMenuOpen"
>
  <span />
  <span />
  <span />
</div>
      </div>
    </div>
     <!-- Mobile navigation -->
    <Transition name="mobile-menu">
      <nav
        v-if="isMenuOpen"
        id="mobile-navigation"
        class="mobile-nav"
        aria-label="Mobile"
      >
        <ul class="mobile-menu">
          <li v-for="item in items" :key="item.to">
            <NuxtLink
              class="mobile-menu__link"
              :to="item.to"
              @click="isMenuOpen = false"
            >
              {{ item.label }}
            </NuxtLink>
          </li>
        </ul>

        <NuxtLink
          class="btn btn-small btn-white mobile-quote"
          to="/request-a-quote"
          @click="isMenuOpen = false"
        >
          Get a Quote
          <Icon name="fa7-solid:arrow-right" />
        </NuxtLink>
      </nav>
    </Transition>
  </header>
</template>

<script setup lang="ts">
const isMenuOpen = ref(false)
const route = useRoute()

watch(
  () => route.fullPath,
  () => {
    isMenuOpen.value = false
  }
)

const items = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Team', to: '/team' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'Blog', to: '/blog' },
  { label: 'Contact', to: '/contact' },
]
</script>

<style lang="css">

.main-header {
  z-index: 4;
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    color: var(--neutral-100);
}

.header__inner {
    border-bottom: 1px solid #fff3;
    justify-content: space-between;
    align-items: center;
    padding-top: 32px;
    padding-bottom: 32px;
    display: flex;
}

.logo-link {
    cursor: pointer;
    transform-style: preserve-3d;
    transition: transform .3s;
}

.logo-link:hover {
    transform: scale3d(1.06, 1.06, 1.01);
}

.main-menu {
  display: flex;
  gap: 24px;
  list-style: none;
  margin: 0;
  padding: 0;
}
.menu-link {
  transition: color .3s;
}

.menu-link:hover {
  color: var(--neutral-400);
}



.blog-view .main-header { color: var(--neutral-800); }
.blog-view .main-header .logo img { filter: invert(1); }

.blog-view .header__inner {
border-bottom: 1px solid var(--neutral-300);

}
.team-view .main-header .btn-white,
.blog-view .main-header .btn-white {
  background-color: var(--color-primary);
  color: var(--neutral-100);
  border-color: var(--color-primary);
}
.team-view .main-header .btn-white:hover,
.blog-view .main-header .btn-white:hover {
  background-color: var(--neutral-100)!important;
  color: var(--color-primary) !important;
  border-color: var(--color-primary) !important; 
}



/* Mobile toggle */

.menu-toggle {
  display: none;
  width: 60px;
  height: 60px;
  padding: 10px;
  background: transparent;
  color: inherit;
  cursor: pointer;
  flex-direction: column;
  justify-content: center;
  gap: 5px;
}

.menu-toggle span {
  display: block;
  width: 30px;
  height: 2px;
  background: currentColor;
  transition: transform 0.3s ease, opacity 0.3s ease;
}

.menu-toggle.active span:nth-child(1) {
  transform: translateY(5px) rotate(45deg);
}

.menu-toggle.active span:nth-child(2) {
  opacity: 0;
}

.menu-toggle.active span:nth-child(3) {
  transform: translateY(-9px) rotate(-45deg);
}




/* Mobile navigation */

.mobile-nav {
  display: none;
}

@media (max-width: 1092px) {

  .header__inner {
    padding-top: 20px;
    padding-bottom: 20px;
  }

  .main-nav {
    display: none;
  }

  .header__socials,
  .header__right > .btn {
    display: none;
  }

  .menu-toggle {
    display: flex;
  }

  .mobile-nav {
    display: block;
    position: absolute;
    top: 100%;
    left: 0;
    right: 0;
    z-index: 5;
    padding: 24px;
    background: var(--color-primary);
    color: var(--neutral-100);
    border-top: 1px solid #fff3;
  }

  .mobile-menu {
    display: flex;
    flex-direction: column;
    list-style: none;
    margin: 0;
    padding: 0;
  }

  .mobile-menu li {
    border-bottom: 1px solid #fff3;
  }

  .mobile-menu__link {
    display: block;
    padding: 15px 0;
    font-size: 18px;
    transition: color .3s;
  }

  .mobile-menu__link:hover,
  .mobile-menu__link.router-link-active {
    color: var(--neutral-400);
  }

  .mobile-quote {
    display: flex;
    width: fit-content;
    margin-top: 24px;
    gap: 12px;
    align-items: center;
    background: var(--neutral-100);
    color: var(--color-primary);
  }
}

/* Menu animation */

.mobile-menu-enter-active,
.mobile-menu-leave-active {
  transition: opacity .25s, transform .25s;
}

.mobile-menu-enter-from,
.mobile-menu-leave-to {
  opacity: 0;
  transform: translateY(-10px);
}


</style>