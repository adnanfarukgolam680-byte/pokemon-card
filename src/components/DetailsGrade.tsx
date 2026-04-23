import { useState } from "react";

const grade = [
    {
        title: "Ungraded",
        id: 1,
        amount: 255,
        Volumn: "1 sale per day",
        inc: 15

    },
    {
        title: "Grade 9",
        id: 2,
        amount: 260,
        Volumn: "2 sale2 per day",
        inc: 7.50

    },
    {
        title: "PSA 10",
        id: 3,
        amount: 949,
        Volumn: "2 sales per day",
        inc: 0

    },
    {
        title: "Grade 8",
        id: 4,
        amount: 221.61,
        Volumn: "1 sale per week",
        inc: 524

    },
    {
        title: "Grade 7",
        id: 5,
        amount: 949,
        Volumn: "1 sale per week",
        inc: 13

    },
    {
        title: "Grade 9.5",
        id: 6,
        amount: 949,
        Volumn: "1 sale per week",
        inc: 44

    },
]


export default function DetailsGrade() {
    const [click, setClick] = useState<number | null>(null)




    return (
        <div className="sm:max-w-294 px-2 mx-auto py-10">
            <div
                className=" grid grid-cols-2  sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6  gap-3 sm:gap-4"
            >
                {grade?.map((item, k) => {
                    const isPositive = item?.inc >= 0;

                    return (
                        <div
                            onClick={() => setClick(item?.id)}
                            key={k}
                            className={` border-2 cursor-pointer   rounded-xl   p-4   bg-white   shadow-sm   hover:shadow-md hover:-translate-y-0.5   transition-all duration-300  ${item?.id == click ? 'border-[#2563EB]' : "border-[#E2E8F0]"}`}
                        >
                       
                            <h1 className="text-[#64748B] font-semibold text-xs sm:text-sm">
                                {item?.title}
                            </h1>

            
                            <div className="flex justify-between items-center mt-2">
                                <h1 className="font-semibold text-lg sm:text-xl">
                                    ${item?.amount?.toFixed(2)}
                                </h1>

                                <span
                                    className={`text-xs sm:text-sm font-medium ${isPositive ? "text-green-500" : "text-red-500"
                                        }`}
                                >
                                    {isPositive ? "+" : "-"}$
                                    {Math.abs(item?.inc).toFixed(2)}
                                </span>
                            </div>

                            {/* VOLUME */}
                            <p className="text-[#94A3B8] font-medium text-[11px] sm:text-xs mt-1">
                                Volume: {item?.Volumn}
                            </p>
                        </div>
                    );
                })}
            </div>
        </div>

    )
}
