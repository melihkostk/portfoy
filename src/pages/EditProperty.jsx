import { Header } from "../components/Header"
import { AppLinks } from "../components/AppLinks";
import { Footer } from "../components/Footer";
import { useEffect, useState } from "react";
import { getDetails } from "../services/propertyDetails";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ClipLoader } from "react-spinners";
import { cloneProperty, deleteGalery, deletePrice, deleteProperty, deleteVideo, getAllOffers, getAllProposals, getAllTransactions, getExternalProposals, getPrices, updateCover, updateDraftStatus, updateProperty, updateSoldStatus, uploadGallery, uploadVideo } from "../services/propertiesApi";
import { replyOffer } from "../services/profileApi";
import close from "../assets/blue-close.png"
import { DeleteVideoPopUp } from "../components/DeleteVideoPopUp";
import whiteClose from "../assets/close.png"
import { EditPropertyGallery } from "../components/EditPropertyGallery";
import { EditPropertyOffers } from "../components/EditPropertyOffers";
import { EditPropertyMove } from "../components/EditPropertyMove";
import { EditPropertySettings } from "../components/EditPropertySettings";
import { EditPropertyInfo } from "../components/EditPropertyInfo";
import { useAppContext } from "../context/AppContext";
import check from "../assets/white-check.png"

export function EditProperty({ setMessage, setMessageShown }) {

    const { translation, translationLoaded } = useAppContext();

    const navigate = useNavigate();

    const [editType, setEditType] = useState("info");
    const [understand, setUnderstand] = useState(true)

    const { id } = useParams()

    const [title, setTitle] = useState("")
    const [passPrice, setPassPrice] = useState("")
    const [sellPrice, setSellPrice] = useState("");
    const [currency, setCurrency] = useState("");
    const [country, setCountry] = useState("");
    const [city, setCity] = useState("");
    const [district, setDistrict] = useState("");
    const [street, setStreet] = useState("");
    const [no, setNo] = useState("");
    const [type, setType] = useState("");
    const [latitude, setLatitude] = useState("");
    const [longitude, setLongitude] = useState("");
    const [status, setStatus] = useState("");
    const [detail, setDetail] = useState([])
    const [loaded, setLoaded] = useState(false);
    const [features, setFeatures] = useState([]);
    const [minPrice , setMinPrice] = useState("");
    const [maxPrice , setMaxPrice] = useState("");

    const [offerMenuShown, setOfferMenuShown] = useState(false)

    useEffect(() => {
        setLoaded(false);
        getDetails(id).then(data => {
            setDetail(data)
            setTitle(data?.title)
            setNo(data?.no)
            setPassPrice(data?.prices?.secondary?.number)
            setMinPrice(data?.prices?.primary?.number)
            setMaxPrice(data?.prices?.secondary?.number)
            setSellPrice(data?.prices?.primary?.number)
            setCurrency(data?.currency?.id)
            setCountry(data?.country?.id)
            setCity(data?.city?.id)
            setDistrict(data?.district?.id)
            setStreet(data?.street?.id)
            setType(data?.type?.title)
            setLatitude(data?.map?.latitude);
            setLongitude(data?.map?.longitude);
            setStatus(data?.status)
            setFeatures((data?.features ?? []).map(group => ({
                ...group,
                features: group.features.map(feature =>
                    feature.input_type === "select"
                        ? {
                            ...feature,
                            value: feature.details?.multiple
                                ? feature.options?.filter(option => option.selected).map(option => option.id) ?? []
                                : feature.options?.find(option => option.selected)?.id ?? ""
                        }
                        : feature
                )
            })))
        }).catch((error) => console.log(error)).finally(() => setLoaded(true));
    }, [id])

    function handleFeatureChange(groupIndex, featureId, newValue) {
        setFeatures(prev => prev.map((group, index) => {
            if (index !== groupIndex) return group;
            return {
                ...group,
                features: group.features.map(feature =>
                    feature.id === featureId ? { ...feature, value: newValue } : feature
                )
            };
        }));
    }

    function handleDelete() {
        deleteProperty(id).then(data => {
            if (data.status === "success") {
                navigate("/company")
                setMessage(data.message)
            }
        }).catch((error) => console.log(error)).finally(() => setMessageShown(true))
    }

    const [deletePopUp, setDeletePopUp] = useState(false)
    const [copyPopUp, setCopyPopUp] = useState(false);

    const [copyTitle, setCopyTitle] = useState("");
    const [cloneImage, setCloneImage] = useState(0)

    function handleClone(e) {
        e.preventDefault();
        setLoaded(false)
        cloneProperty(id, copyTitle, cloneImage).then(data => {
            if (data.status === "success") {
                setCopyPopUp(false)
                navigate(`/properties/${data?.data?.id}/edit`)
                setMessage(data.message)
            }
        }).catch((error) => console.log(error)).finally(() => { setLoaded(true); setMessageShown(true) });
    }

    const [error, setError] = useState([]);

    function handleToggleStatus() {
        const newStatus = status === "published" || status === "sold" ? "draft" : "published";
        setLoaded(false)
        updateDraftStatus(id, newStatus).then(data => {
            if (data.status === "success") {
                navigate("/company")
                setMessage(data.message)
            }
            else {
                setPublishPopUp(false);
                setError(data);
                setToogleMenu(false);
            }
        }).catch((error) => console.log(error)).finally(() => { setLoaded(true); setMessageShown(true) });
    }

    const [toggleMenu, setToogleMenu] = useState(false);

    const [soldPopUp, setSoldPopUp] = useState(false)

    const [hold, setHold] = useState("");

    function handleSoldStatus() {
        setLoaded(false)
        updateSoldStatus(id, hold, "sold").then(data => {
            if (data.status === "success") {
                setSoldPopUp(false)
                navigate("/company")
                setMessage(data.message)
            }
        }).catch((error) => console.log(error)).finally(() => { setLoaded(true); setMessageShown(true) });
    }

    const [publishPopUp, setPublishPopUp] = useState(false);

    const [soldToDraft, setSoldToDraft] = useState(false)

    function handleUpdateProperty() {
        setLoaded(false)
        setError([])
        const details = {};
        features.forEach(group => {
            group.features.forEach(feature => {
                details[feature.id] = feature.value;
            });
        });

        updateProperty(id, title, country, city, district, street, sellPrice, passPrice, minPrice, maxPrice, details).then(data => {
            if (data.status === "success") {
                navigate("/company")
                setMessage(data.message);
                setMessageShown(true)
            }
            else {
                setErrorMessage(data.message)
                setErrorMessageShown(true)
                setError(data)
            }
        }).catch((error) => console.log(error)).finally(() => setLoaded(true))
    }

    const [externalProposals, setExternalProposals] = useState([]);

    useEffect(() => {
        getExternalProposals(id).then(setExternalProposals).catch((error) => console.log(error));
    }, [id])

    const [offers, setOffers] = useState([]);

    useEffect(() => {
        getAllOffers(id).then(setOffers).catch((error) => console.log(error));
    }, [id])

    const [proposals, setProposals] = useState([]);

    useEffect(() => {
        getAllProposals(id).then(setProposals).catch((error) => console.log(error))
    }, [id])

    const [transactions, setTransactions] = useState([]);

    useEffect(() => {
        getAllTransactions(id).then(setTransactions).catch((error) => console.log(error));
    }, [id])

    const [deleteVideoPopUp, setDeleteVideoPopUp] = useState(false);
    const [videoID, setVideoID] = useState(null);
    const [deleteTarget, setDeleteTarget] = useState("video");

    function handleDeleteVideo() {
        setLoaded(false);
        deleteVideo(id, videoID).then(data => {
            if (data.status === "error") {
                setErrorMessage(data.message);
                setErrorMessageShown(true)

            }
            else {
                setSuccessMessage(data.message);
                setSuccessMessageShown(true)
                getDetails(id).then(data => {
                    setDetail(data)
                })
            }
        }).catch((error) => console.log(error)).finally(() => { setDeleteVideoPopUp(false); setLoaded(true) });
    }

    const [errorMessage, setErrorMessage] = useState("");
    const [errorMessageShown, setErrorMessageShown] = useState(false);

    const [successMessage, setSuccessMessage] = useState("");
    const [successMessageShown, setSuccessMessageShown] = useState(false);


    const [uploadVideoShown, setUploadVideoShown] = useState(false);

    const [videoType, setVideoType] = useState("local");
    const [coverImg, setCoverImg] = useState(null);
    const [video, setVideo] = useState(null);

    function handleAddOutsourceVideo(e) {
        setLoaded(false)
        e.preventDefault()
        uploadVideo(id, videoType, video).then(data => {
            if (!data.status) {
                setUploadVideoShown(false)
                setErrorMessage(data.message);
                setErrorMessageShown(true)
            }
            else if (data.status === "error") {
                setUploadVideoShown(false)
                setErrorMessage(data.message);
                setErrorMessageShown(true)
            }
            else {
                setUploadVideoShown(false)
                setSuccessMessage(data.message);
                setSuccessMessageShown(true)
                getDetails(id).then(data => {
                    setDetail(data);
                })
            }
        }).catch((error) => console.log(error)).finally(() => setLoaded(true))
    }

    function handleAddLocalVideo(e) {
        setLoaded(false);
        e.preventDefault();
        uploadVideo(id, videoType, video, coverImg).then(data => {
            if (!data.status) {
                setUploadVideoShown(false)
                setErrorMessage(data.message);
                setErrorMessageShown(true)
            }
            else {
                setUploadVideoShown(false)
                setSuccessMessage(data.message);
                setSuccessMessageShown(true)
                getDetails(id).then(data => {
                    setDetail(data);
                })
            }
        }).catch((error) => console.log(error)).finally(() => setLoaded(true))
    }

    const [mediaID, setMediaID] = useState("");

    function handleDeleteGalery() {
        setLoaded(false);
        deleteGalery(id, mediaID).then(data => {
            if (data.status === "error") {
                setErrorMessage(data.message);
                setErrorMessageShown(true)
            }
            else {
                setSuccessMessage(data.message);
                setSuccessMessageShown(true)
                getDetails(id).then(data => {
                    setDetail(data)
                })
            }
        }).catch((error) => console.log(error)).finally(() => { setDeleteVideoPopUp(false); setLoaded(true) });
    }

    const [coverFile, setCoverFile] = useState(null);

    function handleUpdateCover() {
        setLoaded(false);
        updateCover(id, coverFile).then(data => {
            if (data.status === "error") {
                setErrorMessage(data.message);
                setErrorMessageShown(true)
            }
            else {
                setSuccessMessage(data.message);
                setSuccessMessageShown(true)
                getDetails(id).then(data => {
                    setDetail(data)
                })
            }
        }).catch((error) => console.log(error)).finally(() => setLoaded(true))
    }

    function handleUploadGallery(file, categoryId) {
        setLoaded(false);
        uploadGallery(id, file, categoryId).then(data => {
            if (data.status === "error") {
                setErrorMessage(data.message);
                setErrorMessageShown(true)
            }
            else {
                setSuccessMessage(data.message);
                setSuccessMessageShown(true)
                getDetails(id).then(data => {
                    setDetail(data)
                })
            }
        }).catch((error) => console.log(error)).finally(() => setLoaded(true))
    }

    const [offerInfo, setOfferInfo] = useState([]);
    const [selectedOfferId, setSelectedOfferId] = useState(null);
    const [offerStatus, setOfferStatus] = useState("");
    const [note, setNote] = useState("");

    const closeOfferMenu = () => {
        setOfferMenuShown(false)
        setSelectedOfferId(null)
        setOfferStatus("")
        setNote("")
    }

    function handleReplyOffer() {
        if (!offerStatus) return;
        setLoaded(false);
        replyOffer(selectedOfferId, offerStatus, note).then(data => {
            if (data.status === "error") {
                setErrorMessage(data.message);
                setErrorMessageShown(true)
            }
            else {
                closeOfferMenu()
                setSuccessMessage(data.message);
                setSuccessMessageShown(true)
                getAllOffers(id).then(setOffers)
            }
        }).catch((error) => console.log(error)).finally(() => setLoaded(true))
    }

    const [prices, setPrices] = useState([]);

    useEffect(() => {
        getPrices(id).then(setPrices).catch((error) => console.log(error))
    }, [id])

    const [editPrice, setEditPrice] = useState(false)

    function handleDeletePrice(priceId) {
        deletePrice(id, priceId).then(() => {
            getPrices(id).then(setPrices).catch((error) => console.log(error))
        }).catch((error) => console.log(error));
    }

    return (
        <div className='flex flex-col items-center font-sf'>
            {(deletePopUp || copyPopUp || toggleMenu || editPrice || soldPopUp || publishPopUp || soldToDraft || deleteVideoPopUp || uploadVideoShown || offerMenuShown) && <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"></div>}
            {(!loaded || !translationLoaded) && (
                <div className="fixed inset-0 z-100 flex items-center justify-center bg-white/50 backdrop-blur-sm">
                    <ClipLoader
                        size={150}
                        color="#27c5d2"
                        aria-label="Loading Spinner"
                    />
                </div>
            )}
            <Header />
            {deletePopUp && <div className="fixed top-1/2 left-1/2 overflow-y-auto pb-5 flex max-[992px]:w-full flex-col items-start justify-start -translate-x-1/2 -translate-y-1/2 h-auto w-[27%] bg-white border border-[#eee] rounded-lg z-50">
                <div className="flex justify-end items-center w-full p-4 border-b-[#dee2e6]">
                    <img onClick={() => setDeletePopUp(false)} className="cursor-pointer w-5 h-5" src={close} alt="" />
                </div>
                <div className="text-center flex flex-col items-center justify-start h-full w-full">
                    <div className="flex flex-col items-center">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="lucide w-25 h-25 lucide-trash preview-icon"><path d="M10 11v6"/><path d="M14 11v6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                        <div className="mt-4 flex flex-col items-center">
                            <p className="text-[#545454] text-2xl mb-2">{translation?.data?.business?.are_you_sure}</p>
                            <p className="text-lg leading-6 font-medium text-[#6c757d] max-w-[60%]">{translation?.data?.business?.delete_property_confirm_description}</p>
                        </div>
                    </div>
                    <div className="mt-5 flex gap-2.5 justify-center">
                        <button onClick={() => handleDelete()} className="bg-[#dc3545] cursor-pointer font-semibold hover:bg-[#bb2d3b] transition-colors duration-300 ease-in-out text-white py-2 px-5 rounded-lg text-sm">{translation?.data?.business?.delete_property_confirm_button}</button>
                        <button onClick={() => setDeletePopUp(false)} className="bg-[#f1f1f1] cursor-pointer font-semibold hover:bg-[#c3c3c3] transition-colors duration-300 ease-in-out text-[#4b4b4b] py-2 px-5 rounded-lg text-sm">{translation?.data?.business?.cancel}</button>
                    </div>
                </div>
            </div>}
            {deleteVideoPopUp && <DeleteVideoPopUp setDeleteVideoPopUp={setDeleteVideoPopUp} onClick={deleteTarget === "media" ? handleDeleteGalery : handleDeleteVideo} />}
            {copyPopUp && <form onSubmit={handleClone} className="fixed top-1/2 left-1/2 overflow-y-auto flex max-[992px]:w-full flex-col items-start justify-start -translate-x-1/2 -translate-y-1/2 h-auto w-[27%] bg-white border border-[#eee] rounded-lg z-50">
                <div className="flex justify-between items-center w-full p-4 border-b border-b-[#dee2e6]">
                    <h2 className="text-xl text-[#212529] font-semibold">{translation?.data?.business?.clone_property}</h2>
                    <img onClick={() => setCopyPopUp(false)} className="cursor-pointer w-5 h-5" src={close} alt="" />
                </div>
                <div className="p-4 w-full">
                    <div className="mb-4">
                        <label className="text-[#212529] font-medium" htmlFor="title">{translation?.data?.business?.title}</label>
                        <input required value={copyTitle} onChange={(e) => setCopyTitle(e.target.value)} className="block font-medium px-3 py-1.5 w-full mt-2 rounded-lg border border-[#d9d9d9] focus:outline-none" id="title" name="title" type="text" placeholder={translation?.data?.business?.title} />
                    </div>
                    <div>
                        <p className="text-[#6c757d] mb-4">{translation?.data?.business?.choices}</p>
                        <div className="flex items-center gap-2">
                            <input checked={cloneImage === 1} onChange={(e) => setCloneImage(e.target.checked ? 1 : 0)} className="hidden" id="transfer" name="transfer" type="checkbox" />
                            <label className="select-none cursor-pointer flex items-center gap-2.5" htmlFor="transfer">
                                <div className={`w-3.75 h-3.75 flex items-center justify-center rounded-sm border border-[#d9d9d9] ${cloneImage === 1 ? "bg-[#27c5d2]" : "" }`}>
                                    <img className="w-2.5 h-2.5" src={check} alt="" />
                                </div>
                                {translation?.data?.business?.clone_images_with_property}
                            </label>
                        </div>
                    </div>
                    <div className="flex justify-end gap-2 mt-6">
                        <button onClick={() => setCopyPopUp(false)} className="text-[#4b4b4b] cursor-pointer bg-[#f1f1f1] text-sm rounded-lg py-2 px-5 font-semibold hover:bg-[#c3c3c3] transition-colors duration-300 ease-in-out">{translation?.data?.business?.cancel}</button>
                        <button className="text-white cursor-pointer bg-[#198754] text-sm rounded-lg py-2 px-5 font-semibold hover:bg-[#157347] transition-colors duration-300 ease-in-out">{translation?.data?.business?.save}</button>
                    </div>
                </div>
            </form>}
            {errorMessageShown && <div className="fixed flex items-center gap-2 right-4 rounded-lg font-semibold z-50 top-4 bg-[linear-gradient(to_right,rgb(155,0,0),rgb(220,38,38))] p-3 text-white">
                <p>{errorMessage}</p>
                <img onClick={() => setErrorMessageShown(false)} className="w-5 h-5 cursor-pointer" src={whiteClose} alt="" />
            </div>}
            {successMessageShown && <div className="fixed flex items-center gap-2 right-4 rounded-lg font-semibold z-50 top-4 bg-[linear-gradient(to_right,rgb(0,176,155),rgb(150,201,61))] p-3 text-white">
                <p>{successMessage}</p>
                <img onClick={() => setSuccessMessageShown(false)} className="w-5 h-5 cursor-pointer" src={whiteClose} alt="" />
            </div>}
            {toggleMenu && <div className="fixed top-1/2 left-1/2 overflow-y-auto pb-5 flex max-[992px]:w-full flex-col items-start justify-start -translate-x-1/2 -translate-y-1/2 h-auto w-[27%] bg-white border border-[#eee] rounded-lg z-50">
                <div className="flex justify-end items-center w-full p-4 border-b-[#dee2e6]">
                    <img onClick={() => setToogleMenu(false)} className="cursor-pointer w-5 h-5" src={close} alt="" />
                </div>
                <div className="p-4 w-full">
                    <div className="flex flex-col items-center justify-center">
                        <svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-file-text preview-icon"><path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/><path d="M14 2v5a1 1 0 0 0 1 1h5"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/></svg>
                        <div className="mt-6 max-w-[87%]">
                            <p className="text-center mb-2 text-2xl text-[#545454]">{translation?.data?.business?.convert_draft_property_title}</p>
                            <p className="text-center text-lg text-[#6c757d]">{translation?.data?.business?.convert_draft_property_description}</p>
                        </div>
                    </div>
                    <div className="flex items-center justify-center gap-2.5 mt-5">
                        <button onClick={handleToggleStatus} className="bg-[#ffca64] text-black text-sm font-semibold py-2 px-5 rounded-lg hover:bg-[#ffca2c] transition-colors duration-300 ease-in-out cursor-pointer">{translation?.data?.business?.convert_draft_property_confirm}</button>
                        <button onClick={() => setToogleMenu(false)} className="bg-[#f1f1f1] text-[#4c4c4c] text-sm font-semibold py-2 px-5 rounded-lg hover:bg-[#c3c3c3] transition-colors duration-300 ease-in-out cursor-pointer">{translation?.data?.business?.cancel}</button>
                    </div>
                </div>
            </div>}
            {soldPopUp && <div className="fixed top-1/2 left-1/2 overflow-y-auto pb-5 flex max-[992px]:w-full flex-col items-start justify-start -translate-x-1/2 -translate-y-1/2 h-auto w-[27%] bg-white border border-[#eee] rounded-lg z-50">
                <div className="flex justify-between items-center w-full p-4 border-b border-b-[#dee2e6]">
                    <p className="text-xl text-[#212529] font-semibold">{translation?.data?.business?.property_sold}</p>
                    <img onClick={() => setSoldPopUp(false)} className="cursor-pointer w-5 h-5" src={close} alt="" />
                </div>
                {status === "published" ? <div className="p-4">
                    <div className="text-[#664d03] bg-[#fff3cd] border border-[#ffecb5] p-4 mb-4 rounded-lg">
                        <p>{translation?.data?.business?.property_sold_warning}</p>
                    </div>
                    <p className="text-lg text-[#212529] mb-4 font-semibold">{translation?.data?.business?.property_sold_confirm_hold_on_portfolio}</p>
                    <div className="w-full flex">
                        <button onClick={() => setHold(1)} className={`flex-1 rounded-l-lg py-2.5 ${hold === 1 ? "bg-[#27c5d2] text-white" : "bg-[#f8f8f8] text-[#212529] hover:bg-[#c3c3c3]"} text-sm cursor-pointer transition-colors duration-300 ease-in-out font-semibold border-r border-r-[#0000002D]`}>{translation?.data?.business?.yes}</button>
                        <button onClick={() => setHold(0)} className={`flex-1 rounded-r-lg py-2.5 ${hold === 0 ? "bg-[#27c5d2] text-white" : "bg-[#f8f8f8] text-[#212529] hover:bg-[#c3c3c3]"} cursor-pointer transition-colors duration-300 ease-in-out font-semibold`}>{translation?.data?.business?.no}</button>
                    </div>
                    <div className="flex justify-end mt-6 gap-2">
                        <button onClick={() => setSoldPopUp(false)} className="py-2 px-5 rounded-lg text-sm text-[#4b4b4b] font-semibold bg-[#f1f1f1] cursor-pointer hover:bg-[#c3c3c3] transition-colors duration-300 ease-in-out">{translation?.data?.business?.cancel}</button>
                        <button onClick={handleSoldStatus} className="py-2 px-5 rounded-lg text-sm text-white font-semibold bg-[#198754] cursor-pointer hover:bg-[#157347] transition-colors duration-300 ease-in-out">{translation?.data?.business?.save}</button>
                    </div>
                </div> : <div className="p-4 w-full">
                    <div className="text-[#842029] bg-[#f8d7da] w-full p-4 rounded-lg border border-[#f5c2c7]">
                        <p>{translation?.data?.business?.property_can_sold_only_published}</p>
                    </div>
                </div>}
            </div>}
            {soldToDraft && <div className="fixed top-1/2 left-1/2 overflow-y-auto flex max-[992px]:w-full flex-col items-start justify-start -translate-x-1/2 -translate-y-1/2 h-auto w-[27%] bg-white border border-[#eee] rounded-lg z-50">
                <div className="flex justify-between items-center w-full p-4 border-b border-b-[#dee2e6]">
                    <h2 className="text-xl text-[#212529]">{translation?.data?.business?.convert_draft}</h2>
                    <img onClick={() => setCopyPopUp(false)} className="cursor-pointer w-5 h-5" src={close} alt="" />
                </div>
                <div className="p-4">
                    <div>
                        <p className="text-2xl text-[#212529] mb-2">{translation?.data?.business?.are_you_sure}</p>
                        <p className="text-base text-[#212529] mb-4">{translation?.data?.business?.convert_draft_property_description}</p>
                    </div>
                    <div className="flex justify-end gap-2 mt-6">
                        <button onClick={() => setSoldToDraft(false)} className="bg-[#f1f1f1] text-[#4b4b4b] text-sm rounded-lg cursor-pointer py-2 px-5 font-semibold">{translation?.data?.business?.cancel}</button>
                        <button onClick={handleToggleStatus} className="bg-[#198754] text-white text-sm rounded-lg cursor-pointer py-2 px-5 font-semibold">{translation?.data?.business?.convert_draft}</button>
                    </div>
                </div>
            </div>}
            {publishPopUp && <div className="fixed top-1/2 left-1/2 overflow-y-auto flex max-[992px]:w-full flex-col items-start justify-start -translate-x-1/2 -translate-y-1/2 h-auto w-[27%] bg-white border border-[#eee] rounded-lg z-50">
                <div className="flex justify-between items-center w-full p-4 border-b border-b-[#dee2e6]">
                    <h2 className="text-xl text-[#212529] font-semibold">{translation?.data?.business?.now_publish}</h2>
                    <img onClick={() => setPublishPopUp(false)} className="cursor-pointer w-5 h-5" src={close} alt="" />
                </div>
                <div className="p-4">
                    <p className="text-[#212529]">
                        {translation?.data?.business?.confirm_publish_property_without_gallery_description}
                    </p>
                    <div className="mt-6 flex justify-end gap-2">
                        <button onClick={() => setPublishPopUp(false)} className="bg-[#f1f1f1] text-[#4b4b4b] text-sm rounded-lg cursor-pointer py-2 px-5 font-semibold">{translation?.data?.business?.cancel}</button>
                        <button onClick={handleToggleStatus} className="bg-[#198754] text-white text-sm rounded-lg cursor-pointer py-2 px-5 font-semibold">{translation?.data?.business?.yes}</button>
                    </div>
                </div>
            </div>}
            {editPrice && <div className="fixed top-1/2 left-1/2 overflow-y-auto flex max-[992px]:w-full flex-col items-start justify-start -translate-x-1/2 -translate-y-1/2 h-auto w-[27%] bg-white border border-[#eee] rounded-lg z-50">
                <div className="flex justify-between items-center w-full p-4 border-b border-b-[#dee2e6]">
                    <h2 className="text-xl text-[#212529] font-semibold">{translation?.data?.business?.edit_property_project_prices}</h2>
                    <img onClick={() => setEditPrice(false)} className="cursor-pointer w-5 h-5" src={close} alt="" />
                </div>
                <div className="p-4 w-full">
                    <div className="rounded-lg border border-[#e8e8e8] p-3.75">
                        {prices?.data?.prices?.map(item => (
                            <div className="mb-5 flex justify-between border border-[#d9d9d9] rounded-lg" key={item.id}>
                                <div className="bg-[#e2e2e2] text-[#727272] text-sm font-semibold flex items-center justify-center w-12.5">
                                    {item.price?.code}
                                </div>
                                <div className="flex-1 px-3 py-1.5">
                                    <input className="appearance-none w-full focus:outline-none" value={item.price?.number} type="number" name="" id="" />
                                </div>
                                <div className="bg-[#e2e2e2] text-[#626262] hover:text-white text-sm font-semibold flex items-center justify-center rounded-r-lg w-9.5 hover:bg-[#ff2020] transition-colors duration-300 ease-in-out">
                                    <button onClick={() => handleDeletePrice(item.id)}
                                        className="w-full h-full flex items-center justify-center cursor-pointer">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-trash preview-icon"><path d="M10 11v6"/><path d="M14 11v6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6"/><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>
                                    </button>
                                </div>
                            </div>
                        ))}
                        <div>
                            <button className="bg-[#f1f1f1] text-[#4b4b4b] font-semibold rounded-lg mt-2 py-2 px-5 cursor-pointer hover:bg-[#c3c3c3] transition-colors duration-300 ease-in-out">
                                {translation?.data?.business?.add_new_price}
                            </button>
                        </div>
                    </div>
                </div>
            </div>}
            <div className="w-full bg-[#f8f8f8] flex justify-center py-2.5 mb-7.5">
                <div className="w-full max-w-[90%] flex items-center gap-2">
                    <Link to={"/"} className="text-sm text-[#636363] font-medium hover:text-black transition-colors duration-300 ease-in-out">{translation?.data?.business?.home}</Link>
                    <p className="text-sm text-[#636363] font-medium">{">"}</p>
                    <Link to={"/properties"} className="text-sm text-[#636363] font-medium hover:text-black transition-colors duration-300 ease-in-out">{translation?.data?.business?.properties}</Link>
                    <p className="text-sm text-[#636363] font-medium">{">"}</p>
                    <Link to={`/properties/${id}`} className="text-sm text-[#636363] font-medium hover:text-black transition-colors duration-300 ease-in-out">{title}</Link>
                    <p className="text-sm text-[#636363] font-medium">{">"}</p>
                    <Link className="text-sm text-[#9a9898] font-semibold">{translation?.data?.business?.edit}</Link>
                </div>
            </div>
            <div className="w-full max-w-[90%] mb-7.5">
                <div className="w-full flex justify-between items-center sticky top-0 max-[992px]:flex-col max-[992px]:items-start">
                    <div>
                        <h1 className="text-[25px]">{title}</h1>
                        <ul className="flex text-sm text-[#7d7d7d] mt-1.25 max-[992px]:mb-5 flex-wrap">
                            <li>
                                {status === "draft" ? translation?.data?.business?.statusess?.draft : translation?.data?.business?.statusess?.published}
                            </li>
                            <li className="mx-2.5">
                                -
                            </li>
                            <li>
                                {no}
                            </li>
                            <li className="mx-2.5">
                                -
                            </li>
                            <li>
                                {type}
                            </li>
                        </ul>
                    </div>
                    <div className="w-full max-w-fit">
                        <ul className="flex overflow-x-auto scrollbar-thin">
                            <li>
                                <button onClick={() => setEditType("info")} className={`py-2.5 px-5 text-sm cursor-pointer ${editType === "info" ? "bg-[#d5d5d5]" : ""} text-[#565656] rounded-lg whitespace-nowrap hover:bg-[#ededed] transition-colors duration-300 ease-in-out`}>{translation?.data?.business?.property_info}</button>
                            </li>
                            <li>
                                <button onClick={() => setEditType("galery")} className={`py-2.5 px-5 text-sm cursor-pointer ${editType === "galery" ? "bg-[#d5d5d5]" : ""} text-[#565656] rounded-lg whitespace-nowrap hover:bg-[#ededed] transition-colors duration-300 ease-in-out`}>{translation?.data?.business?.gallery}</button>
                            </li>
                            <li>
                                <button onClick={() => setEditType("offers")} className={`py-2.5 px-5 text-sm cursor-pointer ${editType === "offers" ? "bg-[#d5d5d5]" : ""} text-[#565656] rounded-lg whitespace-nowrap hover:bg-[#ededed] transition-colors duration-300 ease-in-out`}>{translation?.data?.business?.proposals}</button>
                            </li>
                            <li>
                                <button onClick={() => setEditType("move")} className={`py-2.5 px-5 text-sm cursor-pointer ${editType === "move" ? "bg-[#d5d5d5]" : ""} text-[#565656] rounded-lg whitespace-nowrap hover:bg-[#ededed] transition-colors duration-300 ease-in-out`}>{translation?.data?.business?.transactions}</button>
                            </li>
                            {detail.status !== "sold" && <li>
                                <button onClick={() => setEditType("settings")} className={`py-2.5 px-5 text-sm cursor-pointer ${editType === "settings" ? "bg-[#d5d5d5]" : ""} text-[#565656] rounded-lg whitespace-nowrap hover:bg-[#ededed] transition-colors duration-300 ease-in-out`}>{translation?.data?.business?.settings}</button>
                            </li>}
                        </ul>
                    </div>
                </div>
            </div>
            {(error.length !== 0 && error) && <div className="w-full max-w-[90%] bg-[#f8d7da] p-4 rounded-lg mt-2 mb-4 border border-[#f5c2c7]">
                {Object.values(error?.data ?? {}).map((item, index) => {
                    const messages = typeof item === "string" ? [item] : Object.values(item).flat();
                    return (
                        <div className="w-full" key={index}>
                            {messages.map((message, i) => (
                                <p className="text-[#842029]" key={i}>{message}</p>
                            ))}
                        </div>
                    );
                })}
            </div>}
            {detail.status === "draft" && <div className="w-full max-w-[90%]">
                <div className="w-full flex items-center justify-between border border-[#ffecb5] p-4 mb-4 bg-[#fff3cd] rounded-lg">
                    <p className="text-[#664d03]">{translation?.data?.business?.property_draft_status_warning_text}</p>
                    <button onClick={() => setPublishPopUp(true)} className="bg-[#ffca64] text-sm py-2 px-5 rounded-lg cursor-pointer hover:bg-[#ffca2c] transition-colors duration-300 ease-in-out">{translation?.data?.business?.now_publish}</button>
                </div>
            </div>}
            {detail.status === "sold" && <div className="w-full max-w-[90%]">
                <div className="w-full flex items-center justify-between border border-[#27C5D2] p-4 mb-4 bg-[#27c5d217] rounded-lg">
                    <p className="text-[#27c5d2]">{translation?.data?.business?.property_is_sold_text}.</p>
                    <button onClick={() => setSoldToDraft(true)} className="bg-[#27C5D2] text-white text-sm py-2 px-5 rounded-lg cursor-pointer hover:bg-[#026872] transition-colors duration-300 ease-in-out">{translation?.data?.business?.convert_draft}</button>
                </div>
            </div>}
            {editType === "info" && <EditPropertyInfo
                detail={detail}
                title={title}
                setTitle={setTitle}
                currency={currency}
                setCurrency={setCurrency}
                passPrice={passPrice}
                setPassPrice={setPassPrice}
                sellPrice={sellPrice}
                setSellPrice={setSellPrice}
                country={country}
                setCountry={setCountry}
                city={city}
                setCity={setCity}
                district={district}
                setDistrict={setDistrict}
                street={street}
                setStreet={setStreet}
                latitude={latitude}
                longitude={longitude}
                features={features}
                handleFeatureChange={handleFeatureChange}
                handleUpdateProperty={handleUpdateProperty}
                status={status}
                prices={prices}
                setEditPrice={setEditPrice}
                errorMessage={errorMessage}
                minPrice={minPrice}
                maxPrice={maxPrice}
                setMinPrice={setMinPrice}
                setMaxPrice={setMaxPrice}
            />}
            {editType === "settings" && <EditPropertySettings
                detail={detail}
                navigate={navigate}
                id={id}
                setToogleMenu={setToogleMenu}
                setCopyPopUp={setCopyPopUp}
                setDeletePopUp={setDeletePopUp}
                setSoldPopUp={setSoldPopUp}
                errorMessage={errorMessage}
            />}
            {editType === "move" && <EditPropertyMove transactions={transactions} errorMessage={errorMessage} />}
            {editType === "offers" && <EditPropertyOffers
                offerMenuShown={offerMenuShown}
                closeOfferMenu={closeOfferMenu}
                loaded={loaded}
                offerInfo={offerInfo}
                offerStatus={offerStatus}
                setOfferStatus={setOfferStatus}
                note={note}
                setNote={setNote}
                handleReplyOffer={handleReplyOffer}
                offers={offers}
                setOfferMenuShown={setOfferMenuShown}
                setOfferInfo={setOfferInfo}
                setSelectedOfferId={setSelectedOfferId}
                setLoaded={setLoaded}
                proposals={proposals}
                externalProposals={externalProposals}
                errorMessage={errorMessage}
            />}
            {editType === "galery" && <EditPropertyGallery
                detail={detail}
                understand={understand}
                setUnderstand={setUnderstand}
                handleUploadGallery={handleUploadGallery}
                handleUpdateCover={handleUpdateCover}
                setCoverFile={setCoverFile}
                setDeleteVideoPopUp={setDeleteVideoPopUp}
                setMediaID={setMediaID}
                setDeleteTarget={setDeleteTarget}
                setVideoID={setVideoID}
                uploadVideoShown={uploadVideoShown}
                setUploadVideoShown={setUploadVideoShown}
                handleAddOutsourceVideo={handleAddOutsourceVideo}
                setVideoType={setVideoType}
                videoType={videoType}
                video={video}
                setVideo={setVideo}
                coverImg={coverImg}
                setCoverImg={setCoverImg}
                handleAddLocalVideo={handleAddLocalVideo}
                errorMessage={errorMessage}
            />}
            <div className='w-full mt-40 mb-30 max-[992px]:my-7.5'>
                <AppLinks />
            </div>
            <div className='w-full'>
                <Footer />
            </div>
        </div >
    )
}