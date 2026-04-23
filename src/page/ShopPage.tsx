
import * as Slider from '@radix-ui/react-slider';
import { ChevronDown } from 'lucide-react';
import { useState } from 'react';
import image1 from '../assets/Container (1).png';
import image2 from '../assets/Image (Gengar VMAX).png';
import { toastMessag } from '../config/type';
const shopeArray = [
    {
        image: image1,
        title: "Lugia EX",
        des: 'Ancient Origins',
        bottomText: 'Condition: Near Mint',
        badge: "Rare Holo",
        amount: 52
    },
    {
        image: image1,
        title: "Lugia EX",
        des: 'Ancient Origins',
        bottomText: 'Condition: Near Mint',
        badge: "Rare Holo",
        amount: 52
    },
    {
        image: image2,
        title: "Lugia EX",
        des: 'Ancient Origins',
        bottomText: 'Condition: Near Mint',
        badge: "Rare Holo",
        amount: 52
    },
    {
        image: image1,
        title: "Lugia EX",
        des: 'Ancient Origins',
        bottomText: 'Condition: Near Mint',
        badge: "Rare Holo",
        amount: 52
    },
    {
        image: image2,
        title: "Lugia EX",
        des: 'Ancient Origins',
        bottomText: 'Condition: Near Mint',
        badge: "Rare Holo",
        amount: 52
    },
]

export default function ShopPage() {



    const [selectedRarity, setSelectedRarity] = useState('Common');

    const [range, setRange] = useState([5, 200]);
    const rarities = ['Common', 'Rare', 'Holo Rare', 'Ultra Rare', 'Secret Rare'];
    const expansions = ['Silver Tempest', 'Lost Origin', 'Astral Radiance', 'Brilliant Stars'];


    return (
        <div className="min-h-screen flex sm:flex-row flex-col gap-2 md:gap-5 sm:max-w-294 px-2 mx-auto py-10">


            <div className='w-full sm:w-1/3'>
                <div className='border rounded-lg border-[#F1F5F9] p-3'> <div className="flex justify-between items-center mb-6">
                    <h2 className="text-[#8e9aaf] font-bold text-sm tracking-wider">FILTER</h2>
                </div>

                    <h3 className="font-bold text-base mb-6 text-[#1a1a1a]">Price Range</h3>

                    <Slider.Root
                        className="relative flex items-center select-none touch-none w-full h-10"
                        value={range}
                        max={500}
                        step={1}
                        minStepsBetweenThumbs={1}
                        onValueChange={setRange}
                    >
                        {/* The Grey Track */}
                        <Slider.Track className="bg-[#f0f3f8] relative grow rounded-full h-1.5">
                            {/* The Blue Range Highlight */}
                            <Slider.Range className="absolute bg-[#3062e0] rounded-full h-full transition-all duration-200" />
                        </Slider.Track>

                        {/* Left Thumb (Triangle) */}
                        <Slider.Thumb
                            className="block group outline-none cursor-grab active:cursor-grabbing"
                            aria-label="Minimum Price"
                        >
                            <div className="flex flex-col items-center -translate-y-2">
                                <div className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-8 border-t-[#3062e0] transition-transform group-hover:scale-110" />
                            </div>
                        </Slider.Thumb>

                        {/* Right Thumb (Triangle) */}
                        <Slider.Thumb
                            className="block group outline-none cursor-grab active:cursor-grabbing"
                            aria-label="Maximum Price"
                        >
                            <div className="flex flex-col items-center -translate-y-2">
                                <div className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-8 border-t-[#3062e0] transition-transform group-hover:scale-110" />
                            </div>
                        </Slider.Thumb>
                    </Slider.Root>

                    {/* Price Inputs (Updating in real-time) */}
                    <div className="flex items-center gap-3 mt-2">
                        <div className="flex-1 bg-[#f0f3f8] rounded-md py-2.5 px-4 text-center text-[#8e9aaf] font-bold transition-colors">
                            ${range[0]}
                        </div>
                        <span className="text-[#8e9aaf] font-medium">To</span>
                        <div className="flex-1 bg-[#f0f3f8] rounded-md py-2.5 px-4 text-center text-[#8e9aaf] font-bold transition-colors">
                            ${range[1]}
                        </div>
                    </div>


                    {/* Expansion Set */}
                    <div className="mb-8 mt-5">
                        <h3 className="font-bold text-base mb-4">Expansion Set</h3>
                        <div className="space-y-3">
                            {expansions.map((set) => (
                                <label key={set} className="flex items-center group cursor-pointer">
                                    <input type="checkbox" className="hidden peer" />
                                    <div className="w-5 h-5 border-2 border-[#d1d9e6] rounded bg-white peer-checked:bg-[#3062e0] peer-checked:border-[#3062e0] transition-colors mr-3"></div>
                                    <span className="text-[#8e9aaf] font-bold group-hover:text-[#1a1a1a] transition-colors">
                                        {set}
                                    </span>
                                </label>
                            ))}
                        </div>
                    </div>

                    {/* Rarity */}
                    <div className="mb-8">
                        <h3 className="font-bold text-base mb-4">Rarity</h3>
                        <div className="flex flex-wrap gap-2">
                            {rarities.map((rarity) => (
                                <button
                                    key={rarity}
                                    onClick={() => setSelectedRarity(rarity)}
                                    className={`px-4 py-2.5 rounded-lg font-bold text-sm transition-all ${selectedRarity === rarity
                                        ? 'bg-[#3062e0] text-white'
                                        : 'bg-[#f0f3f8] text-[#8e9aaf] hover:bg-[#e2e8f0]'
                                        }`}
                                >
                                    {rarity}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Card Type */}
                    <div>
                        <h3 className="font-bold text-base mb-4">Card Type</h3>
                        <div className="relative">
                            <select onChange={toastMessag} className="w-full appearance-none bg-[#f0f3f8] text-[#8e9aaf] font-bold py-3 px-4 rounded-lg outline-none focus:ring-2 focus:ring-[#3062e0]/20">
                                <option>All Type</option>
                                <option>Pokémon</option>
                                <option>Trainer</option>
                                <option>Energy</option>
                            </select>
                            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                                <ChevronDown size={20} className="text-[#8e9aaf]" />
                            </div>
                        </div>
                    </div></div>
            </div>

            <div className='w-full sm:w-2/3'>

                <div className='grid grid-cols-1 sm:grid-cols-2 gap-3'>
                    {
                        shopeArray?.map((item, k) => {
                            return <div className='bg-[#f7f7f7] border border-gray-200 rounded-lg' key={k}>
                                <div>
                                    <img className='w-full rounded-tl-lg rounded-tr-lg' src={item?.image} alt="" />
                                </div>

                                <div className='p-4 flex flex-col gap-y-2'>
                                    <h1 className='text-[16px]'>{item?.title}</h1>
                                    <h2 className='text-[12px] text-[#4A5565]'>{item?.des}</h2>
                                    <div className='flex justify-between'>
                                        <h2 className='text-[18px] font-semibold text-[#155DFC]'>${item?.amount.toFixed(2)}</h2>

                                        <span className='text-[#193CB8] bg-[#DBEAFE] rounded-md text-[12px] px-2 py-1'>{item?.badge}</span>
                                    </div>
                                    <h1 className='text-[#6A7282] text-[12px]'>{item?.bottomText}</h1>
                                </div>
                            </div>
                        })
                    }
                </div>

            </div>
        </div>
    )
}
