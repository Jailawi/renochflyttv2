<script setup lang="ts">
import { ref } from 'vue'
import OfferForm from '@/components/OfferForm.vue'
import OfferOverview from '@/components/OfferOverview.vue'
import { ProgressBar, Stepper, StepList, Step, Dialog, Button } from 'primevue'
import MovingDate from '@/components/MovingDate.vue'

const showMenu = ref(false)

type DataType = {
  movingDate: string
  flexibleDate: null | boolean
  area: null | number
}

const data = ref<DataType>({
  movingDate: '',
  flexibleDate: null,
  area: null
})

const overview = (payload: Partial<DataType>) => {
  data.value = { ...data.value, ...payload }
}

const toggleMenu = () => {
  showMenu.value = !showMenu.value
}

</script>

<template>
<main class="w-full sm:w-4/5 max-w-[1200px] sm:max-w-[500px] md:max-w-[600px] lg:max-w-[1200px] pb-16 pt-2 px-5 mx-auto ">
  <div class="grid w-full gap-5">
      <div class="flex w-full">
        <a href="https://www.renochflytt.se/" class="cursor-pointer">
          <img src="@/assets/images/renochflytt-logo.png" class="max-h-20" alt="Ren och Flytt Logo" />
        </a>
      </div>
    <div class="grid gap-5 md:gap-15">
      <h1 class="text-xl md:text-3xl text-center">
        Begär en kostnadsfri offert för er flytt - snabbt och enkelt!
      </h1>
      <div class="flex justify-between">
        <div class="w-full max-w-full lg:w-1/2">
          <OfferForm @overview="overview" @toggleMenu="toggleMenu" />
        </div>
        <div class="hidden lg:block">
          <OfferOverview  />
        </div>
      </div>
    </div>
  </div>
    <div
      :class="[
        'fixed bottom-0 right-0 w-full bg-white z-10 h-full py-10 px-3 transition-all items-center duration-500 ease-in-out transform lg:invisible',
        showMenu
          ? 'translate-y-0 opacity-100 pointer-events-auto'
          : 'translate-y-full opacity-0 pointer-events-none',
      ]"
    >
      <div class="fixed top-4 right-4">
        <button @click="showMenu = false">
          <i class="pi pi-chevron-down" style="font-size: 1.5rem"></i>
        </button>
      </div>
      <div class="items-center flex flex-col mt-10">
        <OfferOverview />
        <div class="justify-end w-11/12 flex mt-5">
          <Button @click="showMenu = false" label="Gå vidare" />
        </div>
      </div>
    </div>
    <div
      class="fixed bottom-0 left-0 lg:invisible w-full h-14 bg-orange-100 items-center justify-center flex"
    >
      <button @click="toggleMenu()" class="rounded-md text-black cursor-pointer flex gap-2 items-center">
        Visa offertöversikt
        <i class="pi pi-angle-up"></i>
      </button>
    </div>
  </main>
</template>
