<!--
  App shell. Renders the current route inside a fade transition (animate.css),
  so every page change fades out and the next page fades in.
-->
<script setup lang="ts"></script>

<template>
  <RouterView v-slot="{ Component }">
    <Transition
      appear
      mode="out-in"
      enter-active-class="animate__animated animate__fadeIn animate__faster"
      leave-active-class="animate__animated animate__fadeOut animate__faster"
    >
      <component :is="Component" />
    </Transition>
  </RouterView>
</template>
