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
<style scoped></style>
<template>
    <section
        class="relative min-h-screen flex flex-col md:flex-row bg-black overflow-hidden"
    >
        <div
            class="relative w-full md:w-[55%] bg-gray-200 p-8 md:p-16 flex flex-col justify-between z-10"
            style="clip-path: polygon(0 0, 100% 0, 85% 100%, 0% 100%)"
        >
            <div data-aos="fade-down">
                <div
                    class="w-14 h-14 flex items-center justify-center font-black text-2xl"
                >
                    <img src="../assets/logo.png" alt="Logo" />
                </div>
            </div>

            <div class="flex-grow flex flex-col justify-center">
                <span
                    class="text-xl font-medium font-poppins text-gray-800"
                    data-aos="fade-right"
                    data-aos-delay="200"
                    >Hi, I am</span
                >

                <h1
                    class="text-5xl font-poppins md:text-7xl font-bold text-black mt-2 mb-1"
                    data-aos="fade-right"
                    data-aos-delay="400"
                >
                    Muhammad
                </h1>

                <p
                    class="text-lg font-poppins md:text-xl text-gray-600 font-medium"
                    data-aos="fade-right"
                    data-aos-delay="600"
                >
                    Website Developer / Student at Amikom
                </p>

                <div class="flex gap-4 mt-12">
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

        <div class="relative w-full md:w-[45%] bg-black flex flex-col">
            <nav
                class="absolute top-0 right-0 p-8 md:p-12 z-20 flex items-center gap-8 text-white font-medium"
                data-aos="fade-left"
            >
                <a href="#about" class="hover:text-gray-400 font-poppins text-sm"
                    >About me</a
                >
                <a href="#" class="hover:text-gray-400 font-poppins text-sm"
                    >Skills</a
                >
                <a href="#" class="hover:text-gray-400 font-poppins text-sm"
                    >Portfolio</a
                >
                <button
                    class="bg-white text-black px-6 py-2 rounded-full font-poppins font-bold transition-all duration-300 hover:shadow-white shadow-sm hover:-translate-y-1"
                >
                    CONTACT ME
                </button>
            </nav>

            <div class="absolute bottom-0 w-full flex justify-center items-end">
                <img
                    src="../assets/fotoku.png"
                    alt="Muhammad"
                    class="h-[88vh] object-contain z-10"
                    data-aos="fade-up"
                    data-aos-duration="1500"
                />
            </div>
        </div>
    </section>
</template>
