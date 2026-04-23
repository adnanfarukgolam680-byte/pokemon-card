

import { Calendar, User } from 'lucide-react'
import contentImage from '../assets/Frame 202.png'
import newsImage from '../assets/Image (Top 10 Most Valuable Pokémon Cards in 2026).png'



const newsArray = [
    {
        image: newsImage,
        title: "Top 10 Most Valuable Pokémon Cards in 2026",
        bandge: "Market Analysis",
        des: "Discover the most sought-after Pokémon cards that collectors are chasing this year. From vintage classics to modern chase cards...",
        user: "Sarah Johnson",
        date: "January 12, 2026"
    },
    {
        image: newsImage,
        title: "Top 10 Most Valuable Pokémon Cards in 2026",
        bandge: "Market Analysis",
        des: "Discover the most sought-after Pokémon cards that collectors are chasing this year. From vintage classics to modern chase cards...",
        user: "Sarah Johnson",
        date: "January 12, 2026"
    },
    {
        image: newsImage,
        title: "Top 10 Most Valuable Pokémon Cards in 2026",
        bandge: "Market Analysis",
        des: "Discover the most sought-after Pokémon cards that collectors are chasing this year. From vintage classics to modern chase cards...",
        user: "Sarah Johnson",
        date: "January 12, 2026"
    }
]

const conentArray = [
    {
        image: contentImage,
        title: "Scarlet & Violet: Temporal Forces Set Review",
        user: "Mike Chen"
    },
    {
        image: contentImage,
        title: "Scarlet & Violet: Temporal Forces Set Review",
        user: "Mike Chen"
    },
    {
        image: contentImage,
        title: "Scarlet & Violet: Temporal Forces Set Review",
        user: "Mike Chen"
    },
    {
        image: contentImage,
        title: "Scarlet & Violet: Temporal Forces Set Review",
        user: "Mike Chen"
    },
    {
        image: contentImage,
        title: "How to Grade and Protect Your Pokémon...",
        user: "Mike Chen"
    },
    {
        image: contentImage,
        title: "Scarlet & Violet: Temporal Forces Set Review",
        user: "Mike Chen"
    },
    {
        image: contentImage,
        title: "Scarlet & Violet: Temporal Forces Set Review",
        user: "Mike Chen"
    },
    {
        image: contentImage,
        title: "Scarlet & Violet: Temporal Forces Set Review",
        user: "Mike Chen"
    },
    {
        image: contentImage,
        title: "Scarlet & Violet: Temporal Forces Set Review",
        user: "Mike Chen"
    },
    {
        image: contentImage,
        title: "Scarlet & Violet: Temporal Forces Set Review",
        user: "Mike Chen"
    },
    {
        image: contentImage,
        title: "Scarlet & Violet: Temporal Forces Set Review",
        user: "Mike Chen"
    },
    {
        image: contentImage,
        title: "Scarlet & Violet: Temporal Forces Set Review",
        user: "Mike Chen"
    },
    {
        image: contentImage,
        title: "Scarlet & Violet: Temporal Forces Set Review",
        user: "Mike Chen"
    },
]


export default function NewsPage() {
    return (
        <div className="sm:max-w-294 px-2 mx-auto py-10 min-h-screen">

            <div className="flex sm:flex-row flex-col justify-between gap-5">

                <div className=" sm:w-2/3 ">
                    <h1 className="text-[#101828] font-bold text-2xl sm:text-4xl">News & Articles</h1>


                    <div className='mt-8 flex flex-col gap-y-4'>


                        {
                            newsArray?.map((item, k) => {
                                return <div key={k}>
                                    <div className='border border-[#e4e2e2] rounded-xl'>
                                        <div className=' rounded-lg'>
                                            <img src={item?.image} alt="" />
                                        </div>
                                        <div className='mt-4 p-3 sm:p-6'>
                                            <span className='bg-[#DBEAFE] px-3 py-1 rounded-l-full rounded-r-full'>{item?.bandge}</span>
                                            <div className='flex flex-col gap-y-3 mt-3'>
                                                <h1 className=' text-lg sm:text-3xl'>{item?.title}</h1>
                                                <p className='text-[12px] sm:text-sm text-[#364153]'>{item?.des}</p>

                                                <div className='flex gap-x-3 text-[#4A5565]'>
                                                    <div className='flex items-center gap-x-2'>
                                                        <User size={20} />
                                                        <h1 className='text-[12px] sm:text-[14px]'>{item?.user}</h1>
                                                    </div>

                                                    <div className='flex items-center gap-x-1 sm:gap-x-2'>
                                                        <Calendar size={20} />
                                                        <h1 className='text-[12px] sm:text-[14px]'>{item?.date}</h1>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            })
                        }

                    </div>
                </div>


                <div className="sm:w-1/3 ">

                    <h2 className="text-2xl font-bold">Popular Content</h2>

                    <div className='mt-8 grid grid-cols-2 gap-3'>



                        {
                            conentArray?.map((item, k) => {
                                return <div key={k}>
                                    <div
                                        className="bg-cover bg-center pb-1.75 pl-3.5 rounded-xl pr-5.75 pt-14.75"
                                        style={{ backgroundImage: `url(${item?.image})` }}
                                    >
                                        <h1 className='text-white text-[12px] sm:text-[14px]'>{item?.title}</h1>
                                        <div className='text-[#CFCFCF] flex items-center gap-x-1'>
                                            <User size={20}></User>
                                            <h1 className='text-[12px]'>{item?.user}</h1>
                                        </div>
                                    </div>
                                </div>
                            })
                        }


                    </div>
                </div>

            </div>
        </div>
    )
}
