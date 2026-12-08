import { useAppContext } from "../context/AppContext"

export function ScoreCard({ counts }) {
    const { translation } = useAppContext();
    return (
        <div className="flex flex-col items-center justify-center border border-[#eee] rounded-lg w-80 h-85 max-[992px]:w-full">
            <div>
                <p className="text-center text-[40px] font-semibold">{counts?.data?.score}</p>
                <p className="text-sm text-[#a1a1a1] text-center font-semibold mb-5">
                    {translation?.data?.business?.average_rating}
                    <span className="text-xs block font-semibold">29 {translation?.data?.business?.review}</span>
                </p>
            </div>
            <div className="flex gap-1.25">
                {[1, 2, 3, 4, 5].map((star) => (
                    <svg
                        key={star}
                        xmlns="http://www.w3.org/2000/svg"
                        width="22"
                        height="22"
                        viewBox="0 0 24 24"
                        fill={star <= counts?.data?.score ? "#27c5d2" : "#cfcfcf"}
                        stroke={star <= counts?.data?.score ? "#27c5d2" : "#cfcfcf"}
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="lucide lucide-star"
                    >
                        <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z" />
                    </svg>
                ))}
            </div>
        </div>
    )
}