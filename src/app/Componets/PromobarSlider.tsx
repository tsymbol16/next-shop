import React from 'react';

type PromobarSliderProps = {
    text: string;
    buttonText: string;
    link: string;
}

export default function PromobarSlider({ text, buttonText, link }: PromobarSliderProps) {
    return (
        <div className="flex items-center justify-center bg-[#CD244D] py-[10px] px-[15px] gap-[11px] h-full">
            <span className="text-[15px]/[20px] font-medium text-neutral-50">{text}</span>
            <a href={link} className="bg-[#FFFFFF] text-[#CD244D] py-[2px] px-[10px] text-[12px]/[20px] font-semibold rounded-[5px]">
                {buttonText}
            </a>
        </div>
    );
}
