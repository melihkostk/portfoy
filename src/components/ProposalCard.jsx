import { Link } from "react-router-dom"
import eye from "../assets/eye.png"
import { useAppContext } from "../context/AppContext"

export function ProposalCard({ code, name, status, statusKey, score, created_at, index, id, page }) {
    const { translation } = useAppContext();
    return (
        <tr className={`text-[#212529] font-medium ${index % 2 === 1 ? "bg-[#f8f8f8]" : ""}`}>
            {page !== "external" && <td className="py-3 px-2 overflow-hidden text-ellipsis whitespace-nowrap max-w-[30ch] truncate">{code}</td>}
            <td className="py-3 px-2">{name}</td>
            <td className="py-3 px-2 text-[#6c757d] text-sm whitespace-nowrap">{score == 0 ? translation?.data?.business?.not_yet_review :
                <div className="flex gap-1.25">
                    {[1, 2, 3, 4, 5].map((star) => (
                        <svg
                            key={star}
                            xmlns="http://www.w3.org/2000/svg"
                            width="22"
                            height="22"
                            viewBox="0 0 24 24"
                            fill={star <= score ? "#27c5d2" : "#cfcfcf"}
                            stroke={star <= score ? "#27c5d2" : "#cfcfcf"}
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="lucide lucide-star"
                        >
                            <path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z" />
                        </svg>
                    ))}
                </div>
            }</td>
            <td className="py-3 px-2">
                <span className={`${statusKey === "waiting" ? "bg-[#27C5D2]" : ""} ${statusKey === "expired" ? "bg-[#ED0000]" : ""} ${statusKey === "completed" ? "bg-[#00CC83]" : ""}  text-xs text-white font-semibold py-1.25 px-2 rounded-md`}>{status}</span>
            </td>
            <td className="py-3 px-2 whitespace-nowrap">{created_at}</td>
            {page !== "external" && <td className="text-end py-3 px-2 flex justify-end">
                <Link to={`/proposals/${id}/details`} className="bg-[#27C5D2] w-full max-w-fit text-xs flex items-center justify-center gap-1.25 text-white font-semibold py-2 px-5 rounded-sm cursor-pointer hover:bg-[#026872] transition-colors duration-300 ease-in-out">
                    <img className="w-4 h-4" src={eye} alt="" />
                    {translation?.data?.business?.view}
                </Link>
            </td>}
        </tr>
    )
}