
import Card from "./card"


// const newdata : string = 'hello'
// const newNumber : number = 12;


type MyCustomType = {
    img: string
    title: string
    price: number
    currency: string  
    sale: boolean
}

const data : MyCustomType[] = [
    {
        img: "/img/brushes.png",
        title: "ColorByFeliks ",
        price: 75.67,
        currency: "$",
        sale: true
    },
    {
        img: "/img/brushes.png",
        title: "ColorByFeliks 4-Piece Brush Value Pack",
        price: 24.95,
        currency: "$",
        sale: true
    },
    {
        img: "/img/brushes.png",
        title: "ColorByFeliks 4-Piece Brush Value Pack",
        price: 22.95,
        currency: "$",
         sale: false
    },
    {
        img: "/img/brushes.png",
        title: "ColorByFeliks 4-Piece Brush Value Pack",
        price: 32.97,
        currency: "$",
        sale: true
    }
]

const CardRender = () => {
    return (
        <>
            {data.map((item,index)=><Card product={item} price={item.price} key={index}/>)}
        </>
    )
}
export default function Recently() {
    return (
    <div className="flex gap-5">
       <CardRender />
    </div>
    )
}