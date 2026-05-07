<script setup>
import { Vue3Lottie } from "vue3-lottie";
import Vue from "../assets/lottie/vue.json";
import Js from "../assets/lottie/js.json";
import Html from "../assets/lottie/html.json";
import Css from "../assets/lottie/css.json";
import Figma from "../assets/lottie/figma.json";
import Laravel from "../assets/lottie/Larapel.json";

// Satukan semua ke dalam array agar rapi dan loop bekerja untuk semuanya
const skills = [
    { name: "Vue.js", anim: Vue, type: "lottie" },
    { name: "JavaScript", anim: Js, type: "lottie" },
    { name: "HTML", anim: Html, type: "lottie" },
    { name: "CSS", anim: Css, type: "lottie" },
    { name: "Figma", anim: Figma, type: "lottie" },
    { name: "Laravel", anim: Laravel, type: "lottie" },
    { name: "Tailwind", type: "image" }, // Khusus Image
    { name: "PHP", type: "video" }, // Khusus Video
];
</script>

<template>
    <section class="bg-gray-200 min-h-screen py-20 px-4">
        <div class="max-w-5xl mx-auto">
            <h1
                class="font-poppins text-black text-4xl font-bold text-center mb-16"
                data-aos="fade-up"
            >
                My Skills
            </h1>

            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
                <div
                    v-for="(skill, index) in skills"
                    :key="index"
                    class=""
                    data-aos="fade-up"
                    :data-aos-delay="index * 100"
                >
                    <div class="card-skill">
                        <div
                            class="flex items-center justify-center h-[140px] w-full relative"
                        >
                            <template v-if="skill.type === 'lottie'">
                                <Vue3Lottie
                                    :animationData="skill.anim"
                                    :height="120"
                                    :width="120"
                                />
                            </template>

                            <template v-else-if="skill.type === 'image'">
                                <div class="animate-floating z-10">
                                    <img
                                        src="../assets/lottie/tailwind.png"
                                        class="w-[100px] object-contain"
                                        alt="Tailwind"
                                    />
                                </div>
                                <div
                                    class="animate-shadow-floating absolute bottom-2 w-[50px] h-[10px] bg-black/40 rounded-full blur-md"
                                ></div>
                            </template>

                            <template v-else-if="skill.type === 'video'">
                                <div
                                    class="w-[150px] h-[150px] overflow-hidden"
                                >
                                    <video
                                        src="../assets/lottie/Php.mp4"
                                        autoplay
                                        loop
                                        muted
                                        playsinline
                                        class="w-full h-full object-cover"
                                    ></video>
                                </div>
                            </template>
                        </div>

                        <p
                            class="text-base font-poppins font-bold text-black mt-3"
                        >
                            {{ skill.name }}
                        </p>
                    </div>
                </div>
            </div>
        </div>
    </section>
</template>

<style scoped>
.card-skill {
    width: 100%;
    aspect-ratio: 1 / 1.1; /* Mengubah proporsi dari 4/5 menjadi hampir kotak agar lebih pendek */
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    padding: 1.5rem; /* Padding dikurangi */
    border: 3px solid black; /* Border diperhalus sedikit */
    border-radius: 20px;
    text-align: center;
    background: white;
    transition: all 0.3s ease-out;
    will-change: transform, box-shadow; /* Optimasi agar hover ringan */
}

.card-skill:hover {
    transform: translateY(-8px) !important;
    box-shadow: 0 12px 24px -10px rgba(0, 0, 0, 0.15);
}

/* Animasi Floating tetap sama */
@keyframes floating {
    0%,
    100% {
        transform: translateY(0px);
    }
    50% {
        transform: translateY(-12px);
    }
}

@keyframes shadow-floating {
    0%,
    100% {
        transform: scaleX(1);
        opacity: 0.6;
    }
    50% {
        transform: scaleX(0.5);
        opacity: 0.2;
    }
}

.animate-floating {
    animation: floating 3s ease-in-out infinite;
}

.animate-shadow-floating {
    animation: shadow-floating 3s ease-in-out infinite;
}
</style>
