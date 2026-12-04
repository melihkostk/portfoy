import { Link } from "react-router-dom"

export function Notification({ content, time, is_read, handleMarkAsRead, id, type, details }) {
    return (
        <Link to={
            type === "property_edit"
                ? `/properties/${details?.property_id}/edit`
                : type === "offer_details"
                    ? `/offers/${details?.offer_id}/detail`
                    : "#"
        } onClick={() => handleMarkAsRead(id)} className="flex pb-2.5 my-2.5 border-b border-b-[#eee] cursor-pointer">
            <div className="w-10 h-10 bg-[#f8f8f8] rounded-full flex items-center justify-center">
                {is_read === 1 ? <svg xmlns="http://www.w3.org/2000/svg" width="22" height="18" viewBox="0 0 24 24" fill="none" stroke="#9A9898" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-bell-ring preview-icon"><path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M22 8c0-2.3-.8-4.3-2-6"/><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/><path d="M4 2C2.8 3.7 2 5.7 2 8"/></svg>
                : <svg xmlns="http://www.w3.org/2000/svg" width="22" height="18" viewBox="0 0 24 24" fill="#9A9898" stroke="#9A9898" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-bell-ring preview-icon"><path d="M10.268 21a2 2 0 0 0 3.464 0"/><path d="M22 8c0-2.3-.8-4.3-2-6"/><path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326"/><path d="M4 2C2.8 3.7 2 5.7 2 8"/></svg>
            }
            </div>
            <div className="pl-2.5 w-full">
                <p className={` ${is_read === 1 ? "text-[#a6a6a6]" : "text-black"} text-sm mb-1.25 font-medium hover:text-[#27C5D2] transition-colors duration-300 ease-in-out`}>
                    {content}
                </p>
                <div className="flex items-center opacity-50 gap-1">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-clock-2 preview-icon"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4-2"/></svg>
                    <p className="text-xs text-black font-medium">
                        {time}
                    </p>
                </div>
            </div>
        </Link>
    )
}