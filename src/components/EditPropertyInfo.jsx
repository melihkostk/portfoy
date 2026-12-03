import { useEffect, useState } from "react";
import close from "../assets/blue-close.png";
import pen from "../assets/pencil.png"
import { getAllCities, getAllCountries, getAllCurrencies, getAllDistricts, getAllStreets } from "../services/filterApi";
import { useAppContext } from "../context/AppContext";
import check from "../assets/white-check.png"

export function EditPropertyInfo({
    detail,
    title,
    setTitle,
    currency,
    setCurrency,
    passPrice,
    setPassPrice,
    sellPrice,
    setSellPrice,
    country,
    setCountry,
    city,
    setCity,
    district,
    setDistrict,
    street,
    setStreet,
    latitude,
    longitude,
    features,
    handleFeatureChange,
    handleUpdateProperty,
    status,
    prices,
    setEditPrice,
    errorMessage,
    maxPrice,
    minPrice,
    setMinPrice,
    setMaxPrice
}) {
    const { translation } = useAppContext();
    const [multiSelectTarget, setMultiSelectTarget] = useState(null)

    function toggleMultiSelectOption(optionId) {
        const current = Array.isArray(multiSelectTarget.value) ? multiSelectTarget.value : []
        const next = current.includes(optionId) ? current.filter(id => id !== optionId) : [...current, optionId]
        handleFeatureChange(multiSelectTarget.groupIndex, multiSelectTarget.id, next)
        setMultiSelectTarget(prev => ({ ...prev, value: next }))
    }

    const [countries, setCountries] = useState([]);

    useEffect(() => {
        getAllCountries().then(setCountries);
    }, [])

    const [cities, setCities] = useState([]);

    useEffect(() => {
        if(!country) return;
        getAllCities(country).then(setCities)
    }, [country])

    const [districts , setDistricts] = useState([]);

    useEffect(() => {
        if(!city) return;
        getAllDistricts(city).then(setDistricts);
    }, [city])

    const [streets , setStreets] = useState([]);

    useEffect(() => {
        if(!district) return;
        getAllStreets(district).then(setStreets);
    }, [district])

    const [currencies , setCurrencies] = useState([]);

    useEffect(() => {
        getAllCurrencies().then(setCurrencies);
    }, [])

    return (
        <div className="w-full max-w-[90%]">
            <div className="w-full mb-7.5">
                <div className="p-2.5 border border-[#f8f8f8] rounded-lg">
                    <div className="bg-[#f8f8f8] py-2 px-4 rounded-lg">
                        <h5 className="text-[#676767] text-lg py-1.25">{translation?.data?.business?.basic_info}</h5>
                    </div>
                    <div className="p-4">
                        <div className="px-3 mb-2">
                            <label className={`${errorMessage.toLowerCase().includes(translation?.data?.business?.title.toLowerCase()) ? "text-red-500 font-semibold" : "text-[#6c757d]"}`} htmlFor="title">{translation?.data?.business?.title}</label>
                            <input id="title" name="title" value={title} onChange={(e) => setTitle(e.target.value)} className="py-1.5 px-3 border mt-2 block w-full rounded-lg border-[#d9d9d9] focus:outline-none" type="text" />
                        </div>
                        <div className="flex max-[992px]:flex-col">
                            {!detail.hasPriceRange && <div className="flex-1 px-3 mb-2">
                                <label className={`${errorMessage.toLowerCase().includes(translation?.data?.business?.pass_price.toLowerCase()) ? "text-red-500 font-semibold" : "text-[#6c757d]"}`} htmlFor="pass">{translation?.data?.business?.pass_price} <span className="text-sm">({currencies.find(item => item.id === currency)?.title})</span></label>
                                <input id="pass" name="pass" value={passPrice} onChange={(e) => setPassPrice(e.target.value)} className="appearance-none py-1.5 px-3 border mt-2 block w-full rounded-lg border-[#d9d9d9] focus:outline-none" type="number" />
                            </div>}
                            {!detail.hasPriceRange && <div className="flex-1 px-3 mb-2">
                                <label className={`${errorMessage.toLowerCase().includes(translation?.data?.business?.sell_price.toLowerCase()) ? "text-red-500 font-semibold" : "text-[#6c757d]"}`} htmlFor="sell">{translation?.data?.business?.sell_price} <span className="text-sm">({currencies.find(item => item.id === currency)?.title})</span></label>
                                <input id="sell" value={sellPrice} onChange={(e) => setSellPrice(e.target.value)} name="sell" className="appearance-none py-1.5 px-3 border mt-2 block w-full rounded-lg border-[#d9d9d9] focus:outline-none" type="number" />
                            </div>}
                            {detail.hasPriceRange && <div className="flex-1 px-3 mb-2">
                                <label className={`${errorMessage.toLowerCase().includes(translation?.data?.business?.min_price.toLowerCase()) ? "text-red-500 font-semibold" : "text-[#6c757d]"}`} htmlFor="min">{translation?.data?.business?.min_price} <span className="text-sm">({currencies.find(item => item.id === currency)?.title})</span></label>
                                <input id="min" name="min" value={minPrice} onChange={(e) => setMinPrice(e.target.value)} className="appearance-none py-1.5 px-3 border mt-2 block w-full rounded-lg border-[#d9d9d9] focus:outline-none" type="number" />
                            </div>}
                            {detail.hasPriceRange && <div className="flex-1 px-3 mb-2">
                                <label className={`${errorMessage.toLowerCase().includes(translation?.data?.business?.max_price.toLowerCase()) ? "text-red-500 font-semibold" : "text-[#6c757d]"}`} htmlFor="max">{translation?.data?.business?.max_price} <span className="text-sm">({currencies.find(item => item.id === currency)?.title})</span></label>
                                <input id="max" name="max" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} className="appearance-none py-1.5 px-3 border mt-2 block w-full rounded-lg border-[#d9d9d9] focus:outline-none" type="number" />
                            </div>}
                            {detail.hasPriceRange && <div className="flex-1 px-3 mb-2">
                                <label className={`${errorMessage.toLowerCase().includes(translation?.data?.business?.property_type_prices.toLowerCase()) ? "text-red-500 font-semibold" : "text-[#6c757d]"}`} htmlFor="price-option">{translation?.data?.business?.property_type_prices} ( {prices?.data?.prices?.length} {translation?.data?.business?.property_type_prices_count.replace(":count", "")} )</label>
                                <div id="price-option" name="price-option" className="py-1.5 flex justify-between items-center px-3 border mt-2 w-full rounded-lg border-[#d9d9d9]" type="number">
                                    <div className="flex gap-1">
                                        {prices?.data?.prices?.map(item => (
                                            <span key={item.id} className="bg-[#ebebeb] flex items-center justify-center py-1.25 px-2 text-[#727272] text-xs rounded-lg font-semibold">
                                                {item.price.formatted}
                                            </span>
                                        ))}
                                    </div>
                                    <div className="justify-self-end">
                                        <button onClick={() => setEditPrice(true)} className="bg-[#ebebeb] rounded-lg py-1.25 px-2 cursor-pointer hover:bg-[#27c5d2] hover:shadow-[0_0_30px_#27c5d2] transition-[background-color,box-shadow] duration-300 ease-in-out">
                                            <img className="w-5 h-5" src={pen} alt="" />
                                        </button>
                                    </div>
                                </div>
                            </div>}
                            <div className="flex-1 px-3 mb-2">
                                <label className={`${errorMessage.toLowerCase().includes(translation?.data?.business?.currency.toLowerCase()) ? "text-red-500 font-semibold" : "text-[#6c757d]"}`} htmlFor="currency">{translation?.data?.business?.currency}</label>
                                <select value={currency} onChange={(e) => setCurrency(e.target.value)} id="currency" name="currency" className="appearance-none py-1.5 px-3 border mt-2 block w-full rounded-lg border-[#d9d9d9]" >
                                    {currencies?.map(item => (
                                        <option value={item.id} key={item.id}>
                                            {item.title}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>
                        <div className="flex max-[992px]:flex-col">
                            <div className="flex-1 px-3 mb-2">
                                <label className={`${errorMessage.toLowerCase().includes(translation?.data?.business?.choose?.country.toLowerCase()) ? "text-red-500 font-semibold" : "text-[#6c757d]"}`} htmlFor="country">{translation?.data?.business?.choose?.country}</label>
                                <select className="appearance-none py-1.5 px-3 border mt-2 block w-full rounded-lg border-[#d9d9d9]" id="country" name="country" value={country} onChange={(e) => setCountry(e.target.value)}>
                                    {countries?.data?.map(item => (
                                        <option value={item.id} key={item.id}>{item.title}</option>
                                    ))}
                                </select>
                            </div>
                            <div className="flex-1 px-3 mb-2">
                                <label className={`${errorMessage.toLowerCase().includes(translation?.data?.business?.choose?.city.toLowerCase()) ? "text-red-500 font-semibold" : "text-[#6c757d]"}`} htmlFor="city">{translation?.data?.business?.choose?.city}</label>
                                <select className="appearance-none py-1.5 px-3 border mt-2 block w-full rounded-lg border-[#d9d9d9]" id="country" name="country" value={city} onChange={(e) => setCity(e.target.value)}>
                                    {cities.map(item => (
                                        <option value={item.id} key={item.id}>{item.title}</option>
                                    ))}
                                </select>
                            </div>
                            <div className="flex-1 px-3 mb-2">
                                <label className={`${errorMessage.toLowerCase().includes(translation?.data?.business?.choose?.district.toLowerCase()) ? "text-red-500 font-semibold" : "text-[#6c757d]"}`} htmlFor="district">{translation?.data?.business?.choose?.district}</label>
                                <select id="district" name="district" value={district} onChange={(e) => setDistrict(e.target.value)} className="appearance-none py-1.5 px-3 border mt-2 block w-full rounded-lg border-[#d9d9d9]">
                                    {districts?.map(item => (
                                        <option value={item.id} key={item.id}>{item.title}</option>
                                    ))}
                                </select>
                            </div>
                            <div className="flex-1 px-3 mb-2">
                                <label className={`${errorMessage.toLowerCase().includes(translation?.data?.business?.choose?.street.toLowerCase()) ? "text-red-500 font-semibold" : "text-[#6c757d]"}`} htmlFor="street">{translation?.data?.business?.choose?.street}</label>
                                <select id="street" name="street" value={street} onChange={(e) => setStreet(e.target.value)} className="appearance-none py-1.5 px-3 border mt-2 block w-full rounded-lg border-[#d9d9d9]" type="text">
                                    {streets.map(item => (
                                        <option value={item.id} key={item.id}>{item.title}</option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="w-full mb-7.5">
                <div className="p-2.5 border border-[#f8f8f8] rounded-lg">
                    <div className="bg-[#f8f8f8] py-2 px-4 rounded-lg">
                        <h5 className="text-[#676767] text-lg py-1.25">{translation?.data?.business?.property_map_info}</h5>
                    </div>
                    <div className="p-4">
                        <div className={`flex flex-col items-center justify-center ${latitude && longitude ? "h-100" : "h-50"}`}>
                            {!(latitude && longitude) && <div className="flex flex-col items-center">
                                <p className="text-[#6c757d] mb-4">{translation?.data?.business?.no_map_coordinates_warning}</p>
                                <button className="text-sm font-semibold text-white py-2 px-5 rounded-lg cursor-pointer bg-[#27c5d2] hover:bg-[#026872] transition-colors duration-300 ease-in-out">{translation?.data?.business?.create_map_coordinates}</button>
                            </div>}
                            {(latitude && longitude) && <div className="w-full h-full">
                                <iframe
                                    src={`https://www.google.com/maps?q=${latitude},${longitude}&z=15&output=embed`}
                                    className="w-full block h-full border-0 rounded-lg"
                                    allowFullScreen
                                    loading="lazy"
                                    referrerPolicy="strict-origin-when-cross-origin"
                                    title="Google Maps"
                                />
                            </div>}
                        </div>
                    </div>
                </div>
            </div>
            <div className="w-full mb-7.5">
                {features?.map((item, groupIndex) => (
                    <div key={groupIndex} className="p-2.5 border border-[#f8f8f8] rounded-lg">
                        <div className="bg-[#f8f8f8] py-2 px-4 rounded-lg">
                            <h5 className="text-[#676767] text-lg py-1.25">{item.title}</h5>
                        </div>
                        <div className="p-4">
                            <div className="flex flex-wrap justify-start max-[992px]:flex-col">
                                {item.features?.map(feature => (
                                    <div key={feature.id} className="w-[25%] px-3 mb-2 flex flex-col max-[992px]:w-full">
                                        <div className="flex justify-between items-center">
                                            <label className={`${errorMessage.toLowerCase().includes(feature?.title.toLowerCase()) ? "text-red-500 font-semibold" : "text-[#6c757d]"}`} htmlFor={feature.id}>{feature?.title}</label>
                                            {feature.input_type === "file" && <a className="text-xs text-[#026872] font-semibold" target="_blank" href={feature?.value[0]?.path}>{translation.data.business.view_files_with_count.replace(":count", String(feature?.value?.length || "0"))}</a>}
                                        </div>
                                        {feature.input_type !== "select"
                                            ? <input id={feature.id} name={feature.id} key={feature.id} value={feature.input_type === "text" || feature.input_type === "number" ? feature?.value : ""} onChange={(e) => handleFeatureChange(groupIndex, feature.id, e.target.value)} placeholder={feature?.title} className="py-1.5 px-3 border mt-2 block w-full rounded-lg border-[#d9d9d9]" type={feature.input_type} />
                                            : feature.details?.multiple
                                                ? <button type="button" id={feature.id} onClick={() => setMultiSelectTarget({ ...feature, groupIndex })} className="text-left py-1.5 px-3 border mt-2 block w-full rounded-lg border-[#d9d9d9] cursor-pointer truncate">
                                                    {Array.isArray(feature.value) && feature.value.length > 0
                                                        ? feature.options.filter(option => feature.value.includes(option.id)).map(option => option.title).join(", ")
                                                        : feature.title}
                                                </button>
                                                : <select id={feature.id} name={feature.id} key={feature.id} value={feature.value} onChange={(e) => handleFeatureChange(groupIndex, feature.id, e.target.value)} className="appearance-none py-1.5 px-3 border mt-2 block w-full rounded-lg border-[#d9d9d9]">
                                                    <option value="">{feature.title}</option>
                                                    {feature.options.map(option => (
                                                        <option key={option.id} value={option.id}>{option.title}</option>
                                                    ))}
                                                </select>
                                        }
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            {multiSelectTarget && <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
                <div className="flex flex-col items-start justify-start max-h-[80vh] w-[30%] max-[992px]:w-full bg-white border border-[#eee] rounded-lg">
                    <div className="p-4 flex justify-between w-full items-center border-b border-[#dee2e6]">
                        <h2 className="text-xl text-[#212529] font-semibold">{multiSelectTarget.title}</h2>
                        <img onClick={() => setMultiSelectTarget(null)} className="w-6 h-6 cursor-pointer" src={close} alt="" />
                    </div>
                    <div className="w-full p-4 overflow-y-auto flex flex-wrap">
                        {multiSelectTarget.options.map(option => (
                            <label key={option.id} className="flex items-start w-[calc(33%-10px)] m-1.25 cursor-pointer select-none">
                                <input className="hidden" type="checkbox" checked={Array.isArray(multiSelectTarget.value) && multiSelectTarget.value.includes(option.id)} onChange={() => toggleMultiSelectOption(option.id)} />
                                <div className={`flex items-center justify-center w-3.75 h-3.75 border border-[#d9d9d9] rounded-sm ${multiSelectTarget.value.includes(option.id) ? "bg-[#27c5d2]" : ""}`}>
                                    <img className="w-2.5 h-2.5" src={check} alt="" />
                                </div>
                                <span className="text-[#212529] font-semibold pl-2.5">{option.title}</span>
                            </label>
                        ))}
                    </div>
                    <div className="p-4 flex justify-end w-full">
                        <button onClick={() => setMultiSelectTarget(null)} className="text-sm text-white cursor-pointer bg-[#27c5d2] py-2 px-5 rounded-lg font-semibold hover:bg-[#026872] transition-colors duration-300 ease-in-out">{translation?.data?.business?.save}</button>
                    </div>
                </div>
            </div>}
            <div className="w-full mb-7.5">
                <div className="flex gap-1">
                    <button onClick={handleUpdateProperty} className="text-sm bg-[#27c5d2] text-white rounded-lg py-2 px-5 cursor-pointer hover:bg-[#026872] transition-colors duration-300 ease-in-out">{translation?.data?.business?.update}</button>
                    {status === "draft" && <button className="text-sm bg-[#F1F1F1] text-[#4B4B4B] rounded-lg py-2 px-5 cursor-pointer hover:bg-[#c3c3c3] transition-colors duration-300 ease-in-out">{translation?.data?.business?.update_and_publish}</button>}
                </div>
            </div>
        </div>
    )
}
