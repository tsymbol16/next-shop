import React, { JSX } from 'react';
type props = {
    title: string
    price: number
    img: string
    sale: boolean
    currency: string
}

type CardProps = {
    product: props
    price: number
}

const renderSale = (price: number): JSX.Element => { 
    if(price > 72) return (<span>11% off</span>) 
    if(price > 32) return (<span>59% off</span>) 
    return <span>1% off</span>
}



export default function Card({product,price}: CardProps) {
    return (
        <div className="w-[200px]">
            <div >
                <img src={product.img} alt="" className="aspect-[200/205]"/>
            </div>
            {product.sale && renderSale(price)}
            <div>
                <div>{product.title}</div>
                <div className="font-medium">{product.currency}{price}</div>
            </div>
        </div>
    )
}
