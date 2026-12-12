/*
 * Frontend entry point.
 * - Creates the Vue app, Pinia store and Vue Router.
 * - Configures Vuetify: the app palette lives here (primary, secondary,
 *   accent, surface, error, ...) and Tailwind mirrors it in main.css.
 * - Loads animate.css + AOS and starts AOS for the scroll-in animations.
 */
import { createApp, nextTick } from 'vue'
import { createPinia } from 'pinia'

import { createVuetify } from 'vuetify'
import 'vuetify/styles'
import '@mdi/font/css/materialdesignicons.css'

import App from './App.vue'
import router from './router'
import './main.css'
import 'animate.css/animate.min.css'
import 'aos/dist/aos.css'
import AOS from 'aos'

const app = createApp(App)
const vuetify = createVuetify({
  defaults: {
    global: {
      style: {
        fontFamily: "'Kantumruy Pro', sans-serif",
      },
    },
  },
  theme: {
    defaultTheme: 'light',
    themes: {
      light: {
        colors: {
          primary: "#DCE2F0",
          secondary: '#50586C',
          'primary-text': '#000000',
          'secondary-text': '#FFFFFF',
          'surface': '#FFFFFF',
          stroke: '#50586C',
          accent: '#EA580C',
          error: '#FF0000',
          info: '#2196F3',
          success: '#4CAF50',
          warning: '#FB8C00',
        }
      }
    }
  },
})

app.use(createPinia())
app.use(router)
app.use(vuetify)

app.mount('#app')

AOS.init({
  duration: 600,
  easing: 'ease-out-cubic',
  once: true,
  offset: 40,
})

// New views only exist after the route has rendered, so re-scan them.
router.afterEach(async () => {
  await nextTick()
  AOS.refreshHard()
})
