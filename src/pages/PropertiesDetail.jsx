import { Header } from "../components/Header"
import heart from "../assets/heart.png"
import folder from "../assets/gray-folder.png"
import defaultImg from "../assets/default-property.jpg"
import defaultPP from "../assets/default-company.png"
import { AppLinks } from "../components/AppLinks"
import { Footer } from "../components/Footer"
import { useEffect, useState } from "react"
import { createProposal, getDetails } from "../services/propertyDetails"
import { Link, useNavigate, useParams } from "react-router-dom"
import mark from "../assets/mark.png"
import { FeatureCard } from "../components/featureCard"
import { ClipLoader } from "react-spinners"
import close from "../assets/blue-close.png"
import { createPriceOffer, toggleWishlist } from "../services/propertiesApi"
import grayHeart from "../assets/gray-heart.png"
import { CreateOfferModel } from "../components/CreateOfferModal"
import graph from "../assets/increase-graph.png"
import pen from "../assets/pen.png"
import whiteClose from "../assets/close.png"
import play from "../assets/white-play.png"
import { useAppContext } from "../context/AppContext"

export function PropertiesDetail() {

    const { translation, translationLoaded } = useAppContext();

    const { id } = useParams();
    const navigate = useNavigate();

    const [details, setDetails] = useState([]);
    const [loaded, setLoaded] = useState(false)

    const [photo, setPhoto] = useState("");

    useEffect(() => {
        getDetails(id).then(data => {
            setDetails(data)
            setPhoto(data?.cover)
        }).catch((error) => console.log(error)).finally(() => setLoaded(true))
    }, [id])

    const [offerShown, setOfferShown] = useState(false)

    const [toogleMessage, setToogleMessage] = useState("");
    const [toogleMessageShown, setToogleMessageShown] = useState(false)

    const [errorMessage, setErrorMessage] = useState("")
    const [errorMessageShown, setErrorMessageShown] = useState(false)

    function handleToogle(id) {
        setLoaded(false)
        toggleWishlist(id).then((data => {
            if (data.status === "error") {
                return
            }
            getDetails(id).then(setDetails).finally(() => { setLoaded(true); setToogleMessage(data.message); setToogleMessageShown(true) })
        })).catch((error) => console.log(error))
    }

    const [detailType, setDetailType] = useState("map");

    function handlePriceOffer(e) {
        e.preventDefault()
        setLoaded(false)
        createPriceOffer(id, price, note).then(data => {
            if (data.status === "error") {
                setOfferShown(false)
                setErrorMessageShown(true)
                setErrorMessage(data.message)
            }
            else {
                setOfferShown(false)
                setPrice("")
                setNote("")
                setToogleMessage(data.message)
                setToogleMessageShown(true)
            }
        }).catch((error) => console.log(error)).finally(() => { setLoaded(true) })
    }

    const [price, setPrice] = useState("");
    const [note, setNote] = useState("")

    const [offerModelShown, setOfferModalShown] = useState(false)

    const [selectedCustomer, setSelectedCustomer] = useState("");
    const [selectedCurrencie, setSelectedCurrencie] = useState("");

    const [customerNote, setCustomerNote] = useState("")

    const [step, setStep] = useState(1)

    const [notify, setNotify] = useState(true)

    function handleCreateProposal() {
        setLoaded(false)
        setOfferModalShown(false)
        const properties = { [id]: { price: Number(details?.prices?.primary?.number), title: details?.title } }
        createProposal(customerNote, notify, selectedCurrencie, selectedCustomer, properties).then(data => {
            if (data.status === "success") {
                navigate("/company/proposals", { replace: true });
            }
            else {
                setToogleMessageShown(true)
                setToogleMessage(data.message)
            }
        }).catch((error) => console.log(error)).finally(() => setLoaded(true))
    }

    const [thumbnailType, setThumbnailType] = useState("");

    return (
        <div className='flex flex-col items-center font-sf'>
            {(offerShown || errorMessageShown || offerModelShown) && <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"></div>}
            {(!loaded || !translationLoaded) && (
                <div className="fixed inset-0 z-100 flex items-center justify-center bg-white/50 backdrop-blur-sm">
                    <ClipLoader
                        size={150}
                        color="#27c5d2"
                        aria-label="Loading Spinner"
                    />
                </div>
            )}
            <Header details={details} />
            {offerModelShown && <CreateOfferModel
                setOfferModalShown={setOfferModalShown}
                selectedCustomer={selectedCustomer}
                setSelectedCurrencie={setSelectedCurrencie}
                selectedCurrencie={selectedCurrencie}
                setSelectedCustomer={setSelectedCustomer}
                details={details}
                customerNote={customerNote}
                setCustomerNote={setCustomerNote}
                step={step}
                setStep={setStep}
                property_id={id}
                handleCreateProposal={handleCreateProposal}
                setNotify={setNotify}
                notify={notify}
            />}
            <div className="w-full bg-[#f8f8f8] flex justify-center py-2.5 mb-7.5">
                <div className="w-full max-w-[90%] flex items-center gap-2">
                    <Link to={"/"} className="text-sm text-[#636363] font-medium hover:text-black transition-colors duration-300 ease-in-out">{translation?.data?.business?.home}</Link>
                    <p className="text-sm text-[#636363] font-medium">{">"}</p>
                    <Link to={"/properties"} className="text-sm text-[#636363] font-medium hover:text-black transition-colors duration-300 ease-in-out">{translation?.data?.business?.properties}</Link>
                    <p className="text-sm text-[#636363] font-medium">{">"}</p>
                    <Link to={`/properties?type_id=${details?.type?.id}`} className="text-sm text-[#636363] font-medium hover:text-black transition-colors duration-300 ease-in-out">{details?.type?.title}</Link>
                    <p className="text-sm text-[#636363] font-medium">{">"}</p>
                    <Link className="text-[#9a9898] text-sm font-semibold">{details?.title}</Link>
                </div>
            </div>
            {toogleMessageShown && <div className="fixed flex items-center gap-2 right-4 rounded-lg font-semibold z-50 top-4 bg-[linear-gradient(to_right,rgb(0,176,155),rgb(150,201,61))] p-3 text-white">
                <p>{toogleMessage}</p>
                <img onClick={() => setToogleMessageShown(false)} className="w-5 h-5 cursor-pointer" src={whiteClose} alt="" />
            </div>}
            {errorMessageShown && <div className="fixed top-1/2 left-1/2 flex flex-col items-center justify-start p-3 -translate-x-1/2 -translate-y-1/2 h-1/2 w-1/2 bg-white border border-[#eee] rounded-lg z-50">
                <div onClick={() => setErrorMessageShown(false)} className="self-end cursor-pointer">
                    <img src={close} alt="" />
                </div>
                <div className="border-4 border-[#f8bb86] w-fit rounded-full p-5 mt-10">
                    <img src={mark} alt="" />
                </div>
                <div className="text-xl text-[#545454] pt-4 text-center">
                    {errorMessage}
                </div>
            </div>}
            {offerShown && <div className="fixed top-1/2 scrollbar-thin scrollbar-thumb-[#27c5d2] left-1/2 flex flex-col items-start justify-start -translate-x-1/2 -translate-y-1/2  w-[40%] bg-white border border-[#eee] rounded-lg z-50">
                <div className="flex justify-between w-full p-4 border-b border-b-[#dee2e6]">
                    <h2 className="text-xl text-[#212529] font-semibold">{translation?.data?.business?.create_price_offer}</h2>
                    <img onClick={() => setOfferShown(false)} className="w-6 h-6 cursor-pointer" src={close} alt="" />
                </div>
                <div className="flex w-full max-[992px]:flex-col">
                    <div className="w-1/2 pl-3.75 pt-3.75 pb-3.75 max-[992px]:w-full max-[992px]:p-3.75">
                        <img className="object-cover rounded-lg h-full" src={defaultImg} alt="cover" />
                    </div>
                    <div className="w-1/2 p-12.5 max-[992px]:w-full max-[992px]:p-3.75">
                        <h1 className="text-[#212529] text-[25px] font-semibold mb-2">{details?.title}</h1>
                        <p className="text-sm text-[#6c757d] font-medium">{details?.no}</p>
                        <div className="my-7.5">
                            <p className="text-sm text-[#212529] opacity-70">{translation?.data?.business?.sell_price}</p>
                            <p className="text-lg text-[#212529] font-semibold mb-4">{details?.prices?.primary?.formatted}</p>
                            {details?.badges?.[0]?.title && (
                                <div className="uppercase text-xs bg-[#FFCA64] w-fit py-1.25 px-2 rounded-lg font-semibold">{details.badges[0].title}</div>
                            )}
                        </div>
                        <div>
                            <form onSubmit={handlePriceOffer}>
                                <div>
                                    <label className="text-[#212529] text-base font-medium" htmlFor="price">{translation?.data?.business?.your_offer_price.replace("(:currency)", `(${details?.prices?.primary?.code})`)}</label>
                                    <input value={price} onChange={(e) => setPrice(e.target.value)} required className="appearance-none w-full border border-[#d9d9d9] rounded-lg py-1.5 px-3 focus:outline-none" type="number" placeholder="" name="price" id="price" min={1} />
                                </div>
                                <div>
                                    <label className="text-[#212529] text-base font-medium" htmlFor="note">{translation?.data?.business?.notes}</label>
                                    <textarea value={note} onChange={(e) => setNote(e.target.value)} required className="w-full border border-[#d9d9d9] focus-visible:outline-none rounded-lg py-1.5 px-3" type="text" placeholder="" name="note" id="note" />
                                </div>
                                <div>
                                    <button className="bg-[#27c5d2] text-white rounded-sm h-12.5 px-5 font-semibold cursor-pointer hover:bg-[#026872] transition-colors duration-300 ease-in-out" type="submit">{translation?.data?.business?.submit}</button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>}
            <div className="w-full max-w-[90%]">
                <div className="flex items-start max-[992px]:flex-col max-[992px]:gap-5">
                    <div className="w-1/2 p-3.75 border border-[#eee] rounded-lg max-[992px]:w-full">
                        <div className="flex">
                            <div className="w-40 h-112.5 overflow-y-auto flex flex-col pr-3.75 gap-3.75 max-[992px]:hidden">
                                {details?.galleries?.filter(item => !thumbnailType || item.title === thumbnailType).map(item => (
                                    (item.images.length > 0 && <div className="flex flex-col gap-3.75" key={item.id}>
                                        <div className="text-center">
                                            <p className="text-[#a0a0a0] text-xs uppercase font-semibold">{item.title}</p>
                                        </div>
                                        <div onClick={() => setPhoto(item?.images?.[0]?.path?.small)} className="cursor-pointer">
                                            <img className="rounded-lg" src={defaultImg} alt="" />
                                        </div>
                                    </div>)
                                ))}
                            </div>
                            <a aria-label="cover" href={defaultImg} className="w-[calc(100%-160px)] max-[992px]:w-full pl-5 max-[992px]:pl-0">
                                <img className="w-full h-full object-cover rounded-lg" src={defaultImg} alt="" />
                            </a>
                        </div>
                        <div className="flex gap-2.5 items-center overflow-x-auto py-3.75">
                            {details?.galleries?.map(item => (
                                item.images.length > 0 && (item.title.toLowerCase().includes(translation?.data?.business?.cover_image?.toLowerCase() ?? "")
                                    ? <button onClick={() => setThumbnailType("")} className={`whitespace-nowrap cursor-pointer text-[#4b4b4b] font-semibold text-sm border-2 ${thumbnailType === "" ? "bg-[#eee]" : ""} border-[#f1f1f1] py-1 px-2 rounded-lg hover:shadow-[0_0_30px_rgba(0,0,0,0.1)] transition-shadow duration-300 ease-in-out`} key={item.id}>{translation?.data?.business?.all} ({details?.gallery_count})</button>
                                    : <button onClick={() => setThumbnailType(item.title)} className={`whitespace-nowrap cursor-pointer text-[#4b4b4b] font-semibold text-sm border-2 ${item.title === thumbnailType ? "bg-[#eee]" : ""} border-[#f1f1f1] py-1 px-2 rounded-lg hover:shadow-[0_0_30px_rgba(0,0,0,0.1)] transition-shadow duration-300 ease-in-out`} key={item.id}>{item.title} ({item.images.length})</button>)
                            ))}
                        </div>
                    </div>
                    <div className="w-1/2 pl-12.5 max-[992px]:w-full max-[992px]:pl-0">
                        {(details.status === "draft" || details.status === "sold") && <div className="text-[#664d03] bg-[#fff3cd] border border-[#ffecb5] p-4 mb-4 rounded-lg">
                            {translation?.data?.business?.property_not_publish_warning_text}
                        </div>}
                        <p className="text-sm text-[#888888] mb-2.5 font-medium">{details.no}</p>
                        <h1 className="text-[25px] text-[#212529] mb-3.75 font-semibold">{details.title}</h1>
                        <ul className="flex flex-wrap gap-5">
                            <li className="flex items-center gap-1.25">
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#c2c2c2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-map-pin preview-icon"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" /><circle cx="12" cy="10" r="3" /></svg>
                                <p className="text-[#c2c2c2] text-sm font-medium">{details?.city?.title} / {details?.district?.title} / {details?.street?.title}</p>
                            </li>
                            <li className="flex items-center gap-1.25">
                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#c2c2c2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-building preview-icon"><path d="M12 10h.01" /><path d="M12 14h.01" /><path d="M12 6h.01" /><path d="M16 10h.01" /><path d="M16 14h.01" /><path d="M16 6h.01" /><path d="M8 10h.01" /><path d="M8 14h.01" /><path d="M8 6h.01" /><path d="M9 22v-3a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3" /><rect x="4" y="2" width="16" height="20" rx="2" /></svg>
                                {details?.property_type === "ready" ? <p className="text-[#c2c2c2] text-sm font-medium">{translation?.data?.business?.building_statusess.ready}</p> : <p className="text-[#c2c2c2] text-sm font-medium">{translation?.data?.business?.building_statusess.under_construction}</p>}
                            </li>
                            <li className="flex items-center gap-1.25">
                                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#c2c2c2" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-calendar-days preview-icon"><path d="M8 2v3" /><path d="M16 2v3" /><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M3 9h18" /><path d="M8 13h.01" /><path d="M12 13h.01" /><path d="M16 13h.01" /><path d="M8 17h.01" /><path d="M12 17h.01" /><path d="M16 17h.01" /></svg>
                                <p className="text-[#c2c2c2] font-medium text-sm">{details.updated_at}</p>
                            </li>
                        </ul>
                        <Link to={`/companies/${details?.company?.id}`} className="flex items-center gap-5 bg-[#f2f2f2] p-3.75 w-fit rounded-lg my-7.5 max-[992px]:w-full">
                            <div className="w-13.75 h-13.75 shadow-[0_0_30px_rgb(234_234_234/10%)]">
                                <img className="w-full h-full rounded-full object-cover bg-white" src={defaultPP} alt="" />
                            </div>
                            <div>
                                <p className="mb-1.25 font-bold">{details?.company?.title}</p>
                                <div className="flex items-center gap-1.25">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="#ffdd2d" stroke="#ffdd2d" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-star preview-icon"><path d="M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z" /></svg>
                                    <p className="text-xs font-semibold">{translation?.data?.business?.created_at_for_company.replace(":time", "1 yıl önce")}</p>
                                </div>
                            </div>
                        </Link>
                        <div className="mb-4">
                            {(details?.show_pass_price !== false && !details.hasPriceRange) && <div>
                                <p className="uppercase text-[#5f5f5f] text-xs font-semibold">{translation?.data?.business?.pass_price}</p>
                                <p className="text-[#FFCA64] text-[25px] font-semibold mb-4">{details?.prices?.secondary?.formatted}</p>
                            </div>}
                            <div>
                                <p className="uppercase text-[#5f5f5f] text-xs font-semibold">{!details.hasPriceRange ? translation?.data?.business?.sell_price : translation?.data?.business?.price}</p>
                                <div className="flex">
                                    <p className="text-[#FFCA64] text-[25px] font-semibold mb-4">{!details.hasPriceRange ? details?.prices?.primary?.formatted : `${details?.prices?.primary?.formatted} - ${details?.prices?.secondary?.formatted}`}</p>
                                </div>
                            </div>
                            {details?.badges?.[0]?.title && (
                                <div className={`uppercase text-xs ${details?.badges?.[0]?.key === "discounted" || details?.badges?.[0]?.key === "draft" ? "bg-[#FFCA64]" : "bg-[#27c5d2] text-white"} w-fit py-1.25 px-2 rounded-lg font-semibold`}>{details.badges[0].title}</div>
                            )}
                        </div>
                        {!details.is_owner_company ? (<div className="flex gap-2.5 flex-wrap">
                            <button aria-label="toogle" onClick={() => handleToogle(id)} className={` ${details.in_wishlist ? "bg-[#27c5d2]" : "bg-[#f1f1f1]"} w-11 h-11 rounded-lg flex items-center justify-center cursor-pointer hover:bg-[#c3c3c3] transition-colors duration-300 ease-in-out`}>
                                <img className="w-5 h-5" src={details.in_wishlist ? heart : grayHeart} alt="" />
                            </button>
                            <button aria-label="offer" onClick={() => setOfferShown(true)} className="uppercase font-semibold text-[#4b4b4b] bg-[#f1f1f1] py-2 px-5 text-sm rounded-lg cursor-pointer hover:bg-[#c3c3c3] transition-colors duration-300 ease-in-out">
                                {translation?.data?.business?.create_price_offer}
                            </button>
                            <button aria-label="proposal" onClick={() => setOfferModalShown(true)} className="bg-[#f1f1f1] w-11 h-11 rounded-lg flex items-center justify-center cursor-pointer hover:bg-[#c3c3c3] transition-colors duration-300 ease-in-out">
                                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="#4b4b4b" stroke="#4b4b4b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-folder-plus preview-icon"><path d="M12 10v6" /><path d="M9 13h6" /><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z" /></svg>
                            </button>
                        </div>) : (
                            <div className="flex gap-2.5 flex-wrap">
                                <Link to={`/properties/${id}/edit`} className="bg-[#f1f1f1] rounded-lg font-medium flex items-center gap-1 text-sm py-2 px-5 tracking-[1px] cursor-pointer hover:bg-[#c3c3c3] transition-colors duration-300 ease-in-out">
                                    <img className="w-5 h-5" src={pen} alt="" />
                                    <span>{translation?.data?.business?.property_edit}</span>
                                </Link>
                                <button onClick={() => navigate(`/properties/${id}/boost`)} className="bg-[#ffca64] font-medium rounded-lg flex items-center gap-1 text-sm py-2 px-5 tracking-[1px] cursor-pointer hover:bg-[#ffca2c] transition-colors duration-300 ease-in-out">
                                    <img className="w-4 h-4" src={graph} alt="" />
                                    {translation?.data?.business?.boost_property}
                                </button>
                                <button onClick={() => setOfferModalShown(true)} className="bg-[#f1f1f1] w-11 h-11 rounded-lg flex items-center justify-center cursor-pointer hover:bg-[#c3c3c3] transition-colors duration-300 ease-in-out">
                                    <img className="w-5 h-5" src={folder} alt="" />
                                </button>
                            </div>
                        )}
                        {details.status !== "draft" && <div className="mt-10 flex flex-wrap items-center text-[#767676] hover:text-black transition-colors duration-300 ease-in-out">
                            <a className="text-sm font-semibold cursor-pointer" href="#detail">{translation?.data?.business?.show_property_details_description}</a>
                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="lucide ml-1.5 lucide-chevron-down preview-icon"><path d="m6 9 6 6 6-6"/></svg>
                        </div>}
                    </div>
                </div>
            </div>
            <div id="detail" className="w-full max-w-[90%] mt-12.5">
                <div className="flex max-[992px]:flex-col-reverse max-[992px]:gap-20">
                    <div className="w-[30%] max-[992px]:w-full">
                        {details?.features?.map((item, index) => (
                            <div key={index} className="mb-7.5">
                                <h2 className="p-5 mb-4 text-xl text-[#212529] font-semibold">{item.title}</h2>
                                {item?.features?.map((item, index) => (
                                    <FeatureCard index={index} key={item.id} title={item.title} value={
                                        item?.value?.[0]?.mimetype === "application/pdf"
                                            ? "Var"
                                            : item.title !== "Metrekare (m²)"
                                                ? item.value
                                                : `${item.value.min} - ${item.value.max}`
                                    } id={item.id} />
                                ))}
                            </div>
                        ))}
                    </div>
                    <div className="w-[70%] pl-12.5 sticky top-0 max-[992px]:h-auto h-[calc(100vh-100px)] max-[992px]:static max-[992px]:w-full max-[992px]:pl-0">
                        <div className="mb-5">
                            <button onClick={() => setDetailType("map")} className={`${detailType === "map" ? "bg-[#27C5D2] text-white hover:bg-[#026872]" : "bg-[#eee] text-black hover:bg-[#c3c3c3]"} mr-1.25 py-3.75 px-7.5 cursor-pointer font-semibold rounded-lg transition-colors duration-300 ease-in-out`}>{translation?.data?.business.map_location}</button>
                            <button onClick={() => setDetailType("video")} className={`${detailType === "video" ? "bg-[#27C5D2] text-white hover:bg-[#026872]" : "bg-[#eee] text-black hover:bg-[#c3c3c3]"} py-3.75 px-7.5 cursor-pointer font-semibold rounded-lg transition-colors duration-300 ease-in-out`}>{translation?.data?.business.videos} ({details?.videos?.length > 0 ? details.videos.length : "0"})</button>
                        </div>
                        {detailType === "map" && <div className="h-full">
                            <iframe
                                src={`https://www.google.com/maps?q=${details?.map?.latitude},${details?.map?.longitude}&z=15&output=embed`}
                                className="w-full block h-full border-0 rounded-lg"
                                allowFullScreen
                                loading="lazy"
                                referrerPolicy="strict-origin-when-cross-origin"
                                title="Google Maps"
                            />
                        </div>}
                        {detailType === "video" && <div className="w-full flex">
                            {details?.videos?.map(item => (
                                <a target="_blank" className="w-[calc(33.3%-30px)] relative m-2.5 group" key={item.id} href={item.path}>
                                    <img className="w-full h-full aspect-square object-cover rounded-lg" src={item.cover} alt="cover" />
                                    <div className="absolute rounded-lg flex group-hover:opacity-100 transition-opacity duration-300 ease-in-out items-center w-full h-full justify-center opacity-80 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                                        <img className="max-w-full max-h-full rounded-full group-hover:shadow-[0_0_60px_#fff] transition-shadow duration-300 ease-in-out" src={play} alt="" />
                                    </div>
                                </a>
                            ))}
                        </div>}
                    </div>
                </div>
            </div>
            <div className='w-full mt-40 mb-30 max-[992px]:my-7.5'>
                <AppLinks />
            </div>
            <div className='w-full'>
                <Footer />
            </div>
        </div>
    )
}