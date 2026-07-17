'use client'
import React ,{ useState } from "react";
type FeatureItem = {
    img: string;
    title: string;
    text: string;
    link?: {
        label: string;
        href: string;
    };
};

 type WarningData = {
  text: string;
  image: string;
};

 type DescriptionData = {
  title: string;
  summary: string;
  features: FeatureItem[];
  safety: string;
  guarantee: string;
  warning: WarningData;
  image: string;
};

 export default function Description({
    title,
    summary,
    features,
    safety,
    guarantee,
    warning,
    image
  }: DescriptionData ) {

  const [toggle, setToggle] = useState<boolean[]>(Array(features.length).fill(true));

  const toggleItem = (index: number) => {
   
    setToggle((prev)=>{
       return prev.map((value,i)=>(i === index ? !value : value))
    })
  }
  
  return (
    <section className="description-section py-[60px] px-[20px] bg-[#F6F6F6]">
        <div className="content-wrapper flex flex-col lg:flex-row justify-between gap-[50px] max-w-[1300px] mx-auto">
            <div className="left-column flex flex-col justify-between gap-[30px]">
                <h2 className="section-title text-[28px]/[35px] font-semibold max-w-[420px]">{title}</h2>
                <div className="product-img">
                    <img src={image} alt="paintSet" className="paint-img aspect-[530/515] w-full max-w-[530px] object-contain object-center"/>
                </div>
            </div>
            <div className="right-column text-[20px]/[30px] flex flex-col gap-[25px] max-w-[530px]">
                <p className="product-summary">{summary}</p>
                <ul className="feature-list text-[18px]/[25px] flex flex-col gap-[20px]">
                    {features.map((item, i) => (
                        <li key={i} className="feature-item flex items-start gap-[12px]">
                            <img src={item.img} alt="tick" className="icon w-[20px] h-[20px] mt-[4px]"/>
                            <div>
                                <span className="font-semibold" onClick={()=>toggleItem(i)}>{item.title}</span>
                                  {toggle[i] && ( <div>
                                    {item.link ? (
                                        <>
                                            {item.text.split(item.link.label)[0]}
                                            <a href={item.link.href} className="underline underline-offset-[4px] text-[#f61a4d] font-semibold">
                                                {item.link.label}
                                            </a>
                                            {item.text.split(item.link.label)[1]}
                                        </>
                                    ) : (
                                        item.text
                                    )}
                                </div>)}
                            </div>
                        </li>
                    ))}
                </ul>
                <p className="section-text">{safety}</p>
                <p className="section-text">{guarantee}</p>
                <div className="warning-box text-[18px]/[25px] bg-[#F8A6081A] p-[15px] rounded-[10px] w-[530]">
                    <p className="warning-text flex items-start gap-[10px]">
                    <img src={warning.image} alt="danger"className="danger-icon mt-[2px]"/>
                    {warning.text}
                    </p>
                </div>
            </div>
        </div>
    </section>
  );
}
