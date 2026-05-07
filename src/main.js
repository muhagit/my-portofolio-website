import { createApp } from 'vue'
import './style.css'
import App from './App.vue'
// Import font Poppins di sini
import "@fontsource/poppins"; 
import "@fontsource/poppins/400.css";
import "@fontsource/poppins/700.css";
import AOS from "aos";
import "aos/dist/aos.css";

AOS.init();
createApp(App).mount('#app')
