'use client';


import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, EffectFade } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/effect-fade';

import PromobarSlider from './PromobarSlider';

type SliderData = {
    text: string;
    buttonText: string;
    link: string;
}

const slides: SliderData[] = [
    {
        text: "15% OFF FIRST ORDER FOR ALL NEW CUSTOMERS",
        buttonText: "CLAIM YOUR DISCOUNT",
        link: "/"
    },
    {
        text: "25% OFF FIRST ORDER FOR ALL NEW CUSTOMERS",
        buttonText: "CLAIM YOUR DISCOUNT",
        link: "/"
    },
    {
        text: "50% OFF FIRST ORDER FOR ALL NEW CUSTOMERS",
        buttonText: "CLAIM YOUR DISCOUNT",
        link: "/"
    }
];

export default function Promobar() {
    return (
        <Swiper
            modules={[Autoplay, EffectFade]}
            autoplay={{ delay: 5000 }}
            slidesPerView={1}
            loop={true}
            effect="fade"
            fadeEffect={{ crossFade: true }}
            className=" bg-[#CD244D]"
        >
            {slides.map((slide, index) => (
                <SwiperSlide key={index} >
                    <PromobarSlider {...slide} />
                </SwiperSlide>
            ))}
        </Swiper>
    );
}
