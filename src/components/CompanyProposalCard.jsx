import { Link } from "react-router-dom";
import { useAppContext } from "../context/AppContext";

export function CompanyProposalCard({ name, statusKey, index, code, personal, created_at, score, status, count, id }) {
    const { translation } = useAppContext();
    return (
        <tr className={`text-[#212529] font-medium ${index % 2 === 1 ? "bg-[#f8f8f8]" : ""}`}>
            <td className="py-3 px-2 whitespace-nowrap overflow-hidden text-ellipsis max-w-[30ch] truncate">{code} ({count} {translation?.data?.business?.property})</td>
            <td className="py-3 px-2 whitespace-nowrap">{name}</td>
            <td className="py-3 px-2 whitespace-nowrap text-base">{personal}</td>
            <td className="py-3 px-2 whitespace-nowrap">{created_at}</td>
            <td className="text-sm py-3 px-2 whitespace-nowrap text-[#6c757d] flex">
                {score === 0
                    ? translation?.data?.business?.not_yet_review
                    : [1, 2, 3, 4, 5].map((star) => (
                        <svg
                            key={star}
                            xmlns="http://www.w3.org/2000/svg"
                            width="20"
                            height="20"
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
            </td>
            <td className="py-3 px-2">
                <span className={`text-white text-xs text-center py-2 font-semibold px-2 rounded-lg whitespace-nowrap ${statusKey === "waiting" ? "bg-[#27c5d2]" : ""} ${statusKey === "expired" ? "bg-[#ed0000]" : "bg-[#00cc83]"}`}>
                    {status}
                </span>
            </td>
            <td className="text-start py-3 px-2">
                <Link to={`/proposals/${id}/details`} className="bg-[#f1f1f1] whitespace-nowrap text-sm text-[#4b4b4b] font-semibold py-2 px-5 rounded-sm cursor-pointer hover:bg-[#c3c3c3] transition-colors duration-300 ease-in-out">{translation?.data?.business?.detailed_review}</Link>
            </td>
        </tr>
    )
}