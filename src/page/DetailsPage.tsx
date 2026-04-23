import { Heart, Minus, Plus, Share2, ShoppingCart, TrendingUp } from "lucide-react";
import imagedetais from '../assets/Image (Charizard VMAX).png';
import { Analytics } from "../components/Analytics";
import DetailsGrade from "../components/DetailsGrade";
import RelatedCard from "../components/RelatedCard";
import StoreProducts from "../components/StoreProducts";
import { useLocation } from "react-router";
import { useState } from "react";
import { toastMessag } from "../config/type";


export default function DetailsPage() {

  const [count, setCount] = useState(0);

  const state = useLocation()



  return (
    <div className="sm:max-w-294 px-2 mx-auto sm:py-10">



      <div className="flex flex-col sm:flex-row gap-3 sm:gap-8">


        <div className="w-full sm:w-1/3 ">
          <div className="px-3 sm:px-9 py-18.25 bg-[#F6F8FA] rounded-lg">
            <img className="w-full h-full rounded-md" src={state?.state ? state?.state?.image : imagedetais} alt="" />
          </div>

          <h1 className="text-[#000000] mt-10 font-semibold text-2xl sm:text-4xl">{state?.state ? state?.state?.title : "Prices for Pokemon Paldean Fates Pokemon Cards"}</h1>
          <h2 className="text-[#000000] mt-4 font-medium text-sm">{state?.state ? state?.state?.subTitle : 'Pokemon Paldean Fates card list & price guide. Ungraded & graded values for all Pokemon PAF Pokemon Cards. Set Code: PAF'}</h2>
        </div>


        <div className="w-full sm:w-2/3">

          <div className="flex flex-col gap-y-3">
            <h1 className="text-3xl sm:text-4xl">Charizard VMAX</h1>
            <h2 className="text-[#4A5565] text-[20px]">Champion's Path - 074/073</h2>

            <div className="flex gap-x-2">
              <h1 className="text-[#155DFC] font-bold text-2xl sm:text-3xl ">$425.00</h1>
              <div className="text-[#00A63E] flex gap-x-2.5">
                <TrendingUp />
                <h1>+12% this month</h1>
              </div>
            </div>

            <div className="bg-[#F9FAFB] rounded-md p-6 ">

              <h1 className="text-[#101828] text-[18px]">Card Details</h1>
              <div className="grid grid-cols-2 gap-4 mt-4">

                <div className="flex flex-col gap-y-1">
                  <h1 className="text-[#4A5565] text-sm">Rarity : </h1>
                  <h1 className="text-[#101828]">Secret Rare</h1>
                </div>
                <div className="flex flex-col gap-y-1">
                  <h1 className="text-[#4A5565] text-sm">Type : </h1>
                  <h1>
                    File</h1>
                </div>
                <div className="flex flex-col gap-y-1">
                  <h1 className="text-[#4A5565] text-sm">HP : </h1>
                  <h1 className="text-[#101828]">
                    330</h1>
                </div>
                <div className="flex flex-col gap-y-1">
                  <h1 className="text-[#4A5565] text-sm">Artist : </h1>
                  <h1 className="text-[#101828]">
                    aky CG Works</h1>
                </div>
                <div className="flex flex-col gap-y-1">
                  <h1 className="text-[#4A5565] text-sm">Condition : </h1>
                  <h1 className="text-[#101828]">
                    Near Mint</h1>
                </div>
                <div className="flex flex-col gap-y-1">
                  <h1 className="text-[#4A5565] text-sm">Grading : </h1>
                  <h1 className="text-[#101828]">
                    PSA 10</h1>
                </div>


              </div>
            </div>

            <div className="flex flex-col mt-2 gap-y-2">
              <h1 className="text-[#101828] text-[18px]">Attacks</h1>

              <div className="flex py-1 justify-between border-b border-dotted border-gray-400">
                <h1 className="text-[#101828] text-[16px]">Claw Slash</h1>
                <h2 className="text-[#4A5565] text-[16px]">100 damage</h2>
              </div>
              <div className="flex py-1 justify-between border-b border-dotted border-gray-400">
                <h1 className="text-[#101828] text-[16px]">G-Max Wildfire</h1>
                <h2 className="text-[#4A5565] text-[16px]">300 damage</h2>
              </div>


            </div>



            <div className="bg-[#EFF6FF] mt-3 p-6 rounded-lg flex flex-col gap-y-5">
              <h1>Market Price Range</h1>

              <div className="grid grid-cols-4 gap-4">
                <div>
                  <h1 className="text-[#4A5565] text-[12px]">Low</h1>
                  <p className="text-[#101828] text-sm font-semibold">$410.00</p>
                </div>
                <div>
                  <h1 className="text-[#4A5565] text-[12px]">Mid</h1>
                  <p className="text-[#101828] text-sm font-semibold">$410.00</p>
                </div>
                <div>
                  <h1 className="text-[#4A5565] text-[12px]">High</h1>
                  <p className="text-[#101828] text-sm font-semibold">$490.00</p>
                </div>
                <div>
                  <h1 className="text-[#4A5565] text-[12px]">Avg</h1>
                  <p className="text-[#101828] text-sm font-semibold">$447.00</p>
                </div>
              </div>


            </div>


            <div className="mt-3">

              <div className="flex gap-x-3">

                <div className="flex gap-x-2 border-2 rounded-lg border-[#D1D5DC]">


                  <div onClick={() => setCount(prev => (prev > 1 ? prev - 1 : 1))} className="border-r-2  border-[#D1D5DC] p-4 ">
                    <Minus size={20} className=" cursor-pointer" />
                  </div>
                  <div className="border-r-2 p-4 border-[#D1D5DC]">
                    {count}
                  </div>
                  <div onClick={() => setCount(prev => prev + 1)} className="p-4">
                    <Plus size={20} className="cursor-pointer" />
                  </div>


                </div>

                <div className="flex-1 w-full ">
                  <button onClick={toastMessag} className="bg-[#155DFC] rounded-2xl cursor-pointer text-white text-sm flex items-center justify-center gap-x-2 h-full w-full"> <ShoppingCart /> Add To Cart</button>
                </div>



              </div>

            </div>


            <div className="flex justify-between gap-x-2 ">
              <div className="w-full h-full border-2 border-[#D1D5DC] py-3 rounded-[10px]">
                <button onClick={toastMessag} className="flex justify-center gap-x-2  items-center cursor-pointer  w-full"> <Heart size={20} /> Add to Wishlist</button>
              </div>
              <div className="w-full h-full border-2  py-3  border-[#D1D5DC] rounded-[10px]">
                <button onClick={toastMessag} className="flex justify-center gap-x-2  cursor-pointer items-center w-full"> <Share2 size={20} /> Share</button>
              </div>
            </div>

          </div>




        </div>
      </div>



      <div className="my-10">

        <div className="flex flex-col gap-y-2 mb-3">
          <h1 className="font-semibold text-xl">Price Index: Pokemon Paldean Fates</h1>
          <h1 className=" text-xl sm:w-[60%]">Average ungraded base card value (excludes variants) for Pokemon Paldean Fates |</h1>
        </div>
        <Analytics></Analytics>
      </div>


      <div className="my-5 sm:my-10">
        <DetailsGrade></DetailsGrade>
      </div>


      <div className="text-[#364153]">

        <h1 className="text-2xl sm:text-[40px]">Strategy & Tips</h1>
        <div className="bg-[#F9FAFB] p-6 flex flex-col gap-y-4 rounded-md text-[16px]">
          <h1>Charizard VMAX is a powerful Fire-type Pokemon card that can deal massive damage with its G-Max Wildfire attack. This Secret Rare version from Champion's Path is highly sought after by collectors due to its stunning artwork and competitive viability.</h1>

          <h2 className="font-semibold ">Investment Potential:</h2>

          <h1>This card has shown consistent growth over the past year, making it an excellent addition to any collection or investment portfolio. The PSA 10 grading ensures maximum value retention.</h1>
        </div>
      </div>


      <div className="my-5 sm:my-10">
        <RelatedCard></RelatedCard>
      </div>

      
      <div className="my-5 sm:my-10">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-xl sm:text-3xl  text-[#101828] ">Store Products</h2>
          <button className="text-gray-500 hover:text-gray-700 font-medium">View All</button>
        </div>
        <StoreProducts></StoreProducts>
      </div>

    </div>
  )
}
