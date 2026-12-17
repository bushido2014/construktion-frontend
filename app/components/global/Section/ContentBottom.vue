<template>
    <section class="content-bottom" :style="{ backgroundImage: 'url(/content-bottom.png)' }">
        <div class="container">
            <div class="content-bottom_inner grid grid-2 gap-24">
            <div class="content-bottom__title">
                <h2 class="display-1">Let’s work together</h2>
            </div>
            <div class="content-bottom__buttons flex gap-40 items-center flex-wrap">
               <NuxtLink to="/request-a-quote" class="btn btn-primary btn-white flex gap-12 items-center"><span>Get a quote</span> <Icon name="fa7-solid:arrow-right" /></NuxtLink>
               <NuxtLink to="/services"  class="btn btn-secondary btn-transparent"> Our Services</NuxtLink>
            </div>
            </div>
        </div>
    </section>
</template>

<style scoped>
.content-bottom {
  background-repeat: no-repeat;
  background-size: cover;
  background-position: center;
  color: var(--neutral-100);
  padding-bottom: var(--section-padding);
  /* min-height: 460px; */
  padding-top: 140px;
  padding-bottom: 140px;
}
.content-bottom__buttons {
    justify-self: end;
}

@media (max-width: 992px) { 
 .content-bottom__buttons {
    justify-self: center;
}

 .content-bottom__title {
    text-align: center;
    margin-bottom: var(--space-40);
  }

}
</style>