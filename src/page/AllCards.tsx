import { ArrowRight, Flame, Sparkles, Leaf, Droplets, Crown } from 'lucide-react'
import image1 from '../assets/CategoryImages/Container.png'
import image2 from '../assets/CategoryImages/ImageWithFallback (1).png'
import image5 from '../assets/CategoryImages/ImageWithFallback (2).png'
import image3 from '../assets/CategoryImages/ImageWithFallback (3).png'
import image4 from '../assets/CategoryImages/ImageWithFallback (4).png'
import image6 from '../assets/CategoryImages/ImageWithFallback.png'
import { Link } from 'react-router';
import { useState } from 'react'
import { toastMessag } from '../config/type'


const CategoryList = [

    {
        title: "Elite Trainer Boxes",
        image: image1,
        subTitle: "Everything you need to train"
    }, {
        title: "Booster Boxes",
        subTitle: "Shop now for the latest sets!",
        image: image2
    }, {
        title: "Booster Packs",
        image: image3,
        subTitle: "Open packs and find rare cards"
    }, {
        title: "Tins",
        subTitle: "Collectible tins with exclusive cards",
        image: image4
    }, {
        title: "Graded Cards",
        subTitle: "Premium authenticated cards",
        image: image5
    }, {
        title: "Premium authenticated cards",
        subTitle: "Graded Cards",
        image: image6

    }, {
        title: "Premium authenticated cards",
        subTitle: "Graded Cards",
        image: image6

    }, {
        title: "Premium authenticated cards",
        subTitle: "Graded Cards",
        image: image6
    }, {
        title: "Booster Packs",
        image: image3,
        subTitle: "Open packs and find rare cards"
    }
]


const cardCategories = [
    { name: 'All Cards', count: '1,240 Cards', icon: <Flame size={24} />, color: 'bg-slate-600' },
    { name: 'Fire Types', count: '1,240 Cards', icon: <Crown size={24} />, color: 'bg-orange-500' },
    { name: 'Water Types', count: '980 Cards', icon: <Droplets size={24} />, color: 'bg-blue-500' },
    { name: 'Grass Types', count: '1,100 Cards', icon: <Leaf size={24} />, color: 'bg-green-500' },
    { name: 'Legendary', count: '150 Cards', icon: <Sparkles size={24} />, color: 'bg-purple-500' }

];

const RatryArray = [

    'Ultra Rare',
    'Vintage Base',
    'Holo Rare',
    'Secret Rare'

]


export default function AllCards() {
    const [clickCat, setClickcat] = useState<string>("All Cards")

    return (
        <div className="min-h-screen sm:max-w-294 px-2 mx-auto py-10">

            <div className=' mb-3 sm:mb-6'>
                <h1 className='font-bold text-2xl  sm:text-[32px]'>All Cards</h1>
            </div>

            <div className='flex sm:flex-row flex-col gap-4'>
                <div className='w-full sm:w-1/4  p-2 sm:p-5 border border-[#D1D5DB] rounded-lg'>


                    <div>
                        <h1 className=' font-bold text-[16px]'>Card Types</h1>
                        <h2 className=' text-[12px] text-[#4D6599]'>Filter by elemental energy</h2>
                    </div>

                    <div className='flex mt-6 flex-col gap-y-3 sm:gap-y-6'>
                        {
                            cardCategories?.map((item, k) => {
                                return <div onClick={() => setClickcat(item?.name)} className={`flex  cursor-pointer py-2 px-3 rounded-lg gap-x-2.5
  transition-all duration-300 ease-in-out
  ${item?.name === clickCat ? 'bg-sky-100 ml-4' : 'ml-0'}
`} key={k}>

                                    <div className={`} font-bold ${item?.name == clickCat ? 'text-[#2463EB] ' : 'text-black'} `}>
                                        {item?.icon}
                                    </div>
                                    <div>
                                        <h1 className={`font-bold text-sm ${item?.name == clickCat ? 'text-[#2463EB] ' : 'text-black'}`}>{item?.name}</h1>
                                    </div>
                                </div>
                            })
                        }
                    </div>

                    <div className='mt-9'>
                        <h1 className='font-bold text-[16px]'>Rarity</h1>
                        <h2 className='text-[#4D6599] text-[12px]'>Browse by card scarcity</h2>
                    </div>

                    <div className='flex flex-col gap-4 mt-5'>
                        {
                            RatryArray?.map((item, k) => {
                                return <div key={k} className='flex  gap-x-2 items-center '>
                                    <div>
                                        <input
                                            type="checkbox"
                                            className="w-4 h-4  border rounded-lg border-[#D1D5DB] accent-[#D1D5DB] cursor-pointer"
                                        />
                                    </div>
                                    <h1 className='text-sm text-[#0E121B]'>{item}</h1>

                                </div>
                            })
                        }

                    </div>

                  <div className='w-full mt-3'>
                      <button onClick={toastMessag} className='text-[#2463EB]  w-full py-2.25 font-semibold cursor-pointer text-sm rounded-lg px-8 border border-[#2463EB]'>Clear All Filters</button>
                  </div>

                </div>

                <div className='w-full  sm:w-3/4'>
                    <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-5'>
                        {
                            CategoryList?.map((item, key) => {

                                // /cardDetails/:id
                                return <Link key={key} state={item} className='cursor-pointer' to={'/cardDetails/:id'}>

                                    <div className=' hover:scale-x-50 transition duration-1000 rounded-md  space-y-2 bg-[#F8FAFC] shadow-lg   '>

                                        <div className=''>
                                            <img className='w-full   rounded-tl-2xl  rounded-tr-2xl
                                    ' src={item?.image} alt="" />
                                        </div>
                                        <div className='space-y-3 p-3'>
                                            <h1 className='text-[20px] font-semibold'>{item?.title.slice(0, 20)}...</h1>
                                            <h1 className='text-[15px]'>{item?.subTitle}</h1>

                                            <div className='hover:scale-95 mb-2 transition duration-1000 '>
                                                <button className='text-[#2B7FFF] hover:cursor-pointer flex items-center gap-3 text-sm '>Show More <ArrowRight className='text-[#2B7FFF]' size={18} /> </button>
                                            </div>
                                        </div>
                                    </div></Link>
                            })
                        }
                    </div>
                </div>
            </div>

        </div>
    )
}
