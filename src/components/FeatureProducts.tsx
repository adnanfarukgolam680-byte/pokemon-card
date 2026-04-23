

import { ArrowRight, ShoppingCart } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'
import image1 from '../assets/CategoryImages/Container.png'
import image2 from '../assets/CategoryImages/ImageWithFallback (1).png'
import image4 from '../assets/CategoryImages/ImageWithFallback (4).png'
import image3 from '../assets/pke.jpg'
import star from '../assets/star.png'



const buttonArray = ["All", "Newest", "Best Sellers", "Price"]

const productList = [
    {
        title: "Scarlet & Violet Booster Box",
        image: image1,
        rating: 4.5,
        price: 199.55,
        status: "Best Seller"
    }, {
        title: "Crown Zenith Elite Trainer Box",
        image: image2,
        rating: 4,
        price: 200.00,
        status: "New"
    }, {
        title: "Obsidian Flames Booster Pack",
        image: image3,
        rating: 3,
        price: 150.00,
        status: ""
    }, {
        title: "Charizard Collector Tin",
        image: image4,
        rating: 4,
        price: 140.00,
        status: "New"
    }, {
        title: "Paldean Fates Booster Box",
        image: image3,
        price: 80.00,
        rating: 4,
        status: "New"
    }
    , {
        title: "Paldean Fates Booster Box",
        image: image3,
        price: 80.00,
        status: "",
        rating: 4,
    }

]



export default function FeatureProducts() {

    const [btnType, setBtnType] = useState<string>("All")



    return (
        <div className='sm:max-w-294 px-2 mx-auto'>


            <div className='flex flex-col sm:flex-row justify-between my-7'>
                <h1 className='text-[#111827] text-3xl font-bold'>All Cards</h1>

                <div className='flex flex-wrap  gap-1'>
                    {
                        buttonArray?.map((item, key) => <button onClick={() => setBtnType(item)} className={`px-3.5 cursor-pointer ${btnType == item ? "bg-[#155DFC]" : "bg-[#111827]"} text-sm rounded-md  text-white py-1.5 `} key={key}>{item}</button>)
                    }
                </div>
            </div>



            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {productList?.map((item, key) => (
                    <Link key={key} to={`/cardDetails/:id`}>
                        <div
                            className="
        group
        h-105
        bg-[#F8FAFC]
        rounded-lg
        shadow-lg
        overflow-hidden
        flex flex-col
        transition-transform
        duration-500
        transform
        hover:rotate-y-6 hover:-rotate-x-3 hover:scale-[1.03]
        transform-3d
      "
                        >
                            {/* Image */}
                            <div className="h-2/3 relative overflow-hidden">
                                <img
                                    src={item?.image}
                                    alt=""
                                    className="
            h-full w-full object-cover
            transition-transform duration-700
            group-hover:scale-110
          "
                                />

                                {item?.status && (
                                    <span className="absolute left-2 top-2 rounded-full text-[12px] text-white bg-[#155DFC] px-3 py-1">
                                        {item?.status}
                                    </span>
                                )}
                            </div>

                            {/* Content */}
                            <div className="h-1/3 p-4 flex flex-col justify-between">
                                <div>
                                    <h1 className="text-lg text-[#111827] font-semibold">
                                        {item?.title.slice(0, 23)}...
                                    </h1>

                                    <div className="flex gap-x-1 mt-2">
                                        {Array.from({ length: item?.rating ?? 0 }).map((_, k) => (
                                            <img key={k} src={star} alt="star" />
                                        ))}
                                    </div>
                                </div>

                                <div className="flex justify-between items-center">
                                    <h1 className="font-bold text-2xl">
                                        ${item?.price.toFixed(2)}
                                    </h1>

                                    <button className="bg-[#155DFC] p-3 rounded-lg transition hover:scale-110">
                                        <ShoppingCart className="text-white" size={18} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    </Link>
                ))}

            </div>

            <div className="flex items-center my-5 justify-center">

                <Link to={'/all-cards'}>
                    <button className="flex cursor-pointer text-[18px] items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors">
                        View All
                        <ArrowRight size={20} />
                    </button>
                </Link>
            </div>



        </div>
    )
}
