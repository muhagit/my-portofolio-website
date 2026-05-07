<template>
    <section class="bg-gray-100 overflow-hidden" id="about">
        <div class="h-screen flex flex-row">
            <div class="flex flex-col bg-black pl-30 justify-center w-[55%]">
                <h1
                    class="font-poppins text-white font-bold text-start text-5xl"
                    data-aos="fade-down"
                    data-aos-delay="200"
                >
                    About Me
                </h1>
                <p
                    class="font-poppins text-white text-justify w-147 mt-6"
                    data-aos="fade-up"
                    data-aos-delay="400"
                >
                    Saya adalah mahasiswa Informatika di Universitas AMIKOM
                    Yogyakarta yang memiliki minat mendalam pada pengembangan
                    web dan UI/UX Design. Fokus utama saya adalah membangun
                    aplikasi web yang responsif dan efisien menggunakan
                    ekosistem Laravel dan Vue.js. Dengan mengawali setiap proyek
                    melalui perancangan antarmuka di Figma dan sentuhan Tailwind
                    CSS, saya memastikan setiap karya tidak hanya berfungsi
                    dengan baik secara teknis, tetapi juga memiliki visual yang
                    modern, intuitif, dan ramah pengguna.
                </p>
            </div>

            <div
                class="bg-white flex flex-col items-center justify-center w-[45%]"
            >
                <img
                    src="../assets/fotoku2.JPG"
                    class="fotoku mb-5 object-cover"
                    alt=""
                    data-aos="zoom-in"
                    data-aos-delay="600"
                />

                <h1
                    class="font-poppins text-2xl text-center font-bold"
                    data-aos="fade-up"
                    data-aos-delay="700"
                >
                    Muhammad Nur Syafii
                </h1>
                <h1
                    class="font-poppins text-2xl text-center font-bold mb-2"
                    data-aos="fade-up"
                    data-aos-delay="800"
                >
                    (He/Him)
                </h1>
                <h1
                    class="font-poppins text-sm"
                    data-aos="fade-up"
                    data-aos-delay="900"
                >
                    Website Developer & UI/UX Designer
                </h1>
                <div data-aos="fade-up" data-aos-delay="1000">
                    <button
                        class="btn mt-5 bg-black text-white px-4 py-2 rounded-2xl font-poppins font-bold hover:bg-gray-300 hover:text-black transition-all duration-300 hover:shadow-gray-400 shadow-md hover:-translate-y-1"
                    >
                        Contact Me
                    </button>
                </div>

                <div class="sosmed flex flex-row gap-4 mt-5">
                    <div data-aos="flip-left" data-aos-delay="1100">
                        <a
                            href="#"
                            class="group w-12 h-12 p-2 bg-gray-300 rounded-lg flex items-center justify-center hover:bg-black transition-all duration-300 shadow-md hover:shadow-xl hover:-translate-y-1"
                        >
                            <img
                                src="../assets/logo/github.png"
                                alt="Github"
                                class="group-hover:invert transition-all duration-300"
                            />
                        </a>
                    </div>
                    <div data-aos="flip-left" data-aos-delay="1200">
                        <a
                            href="#"
                            class="group w-12 h-12 p-2 bg-gray-300 rounded-lg flex items-center justify-center hover:bg-black transition-all duration-300 shadow-md hover:shadow-xl hover:-translate-y-1"
                        >
                            <img
                                src="../assets/logo/link.png"
                                alt="Github"
                                class="group-hover:invert transition-all duration-300"
                            />
                        </a>
                    </div>
                    <div data-aos="flip-left" data-aos-delay="1300">
                        <a
                            href="#"
                            class="group w-12 h-12 p-2 bg-gray-300 rounded-lg flex items-center justify-center hover:bg-black transition-all duration-300 shadow-md hover:shadow-xl hover:-translate-y-1"
                        >
                            <img
                                src="../assets/logo/social.png"
                                alt="Github"
                                class="group-hover:invert transition-all duration-300"
                            />
                        </a>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<style scoped>
.fotoku {
    width: 250px;
    height: 250px;
}

.logo {
    width: 40px;
    height: 40px;
}

.btn {
    transition: all 0.3s ease;
}
</style>

<script setup>
import AOS from "aos";
import "aos/dist/aos.css";
import { onMounted } from "vue";

onMounted(() => {
    AOS.init({
        duration: 1000, // Durasi animasi (ms)
        once: false, // Animasi hanya jalan sekali saat scroll
    });
});
</script>
