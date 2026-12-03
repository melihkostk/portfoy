import downArrow from "../assets/down-arrow.png"
import { useEffect, useState } from "react"
import { getAllCities, getAllCountries, getAllDistricts, getAllStreets, getAllCurrencies, getAllFilterOptions } from "../services/filterApi"
import { getAllPropertiesType } from "../services/propertiesApi"
import { useAppContext } from "../context/AppContext"
import check from "../assets/white-check.png"

export function Filter({searchParams , typeId}) {
    const { translation } = useAppContext();

    const [priceFilter, setPriceFilter] = useState(false)
    const [cateFilter, setCateFilter] = useState(false)
    const [locationFilter, setLocationFilter] = useState(false);

    const [countries, setCountries] = useState([])
    const [countryId, setCountryId] = useState("");

    const [cities, setCities] = useState([])
    const [cityId, setCityId] = useState("");

    const [district, setDistrict] = useState([]);
    const [districtId, setDistrictId] = useState("");

    const [street, setStreet] = useState([]);
    const [streetId, setStreetId] = useState("");

    const [currencies, setCurrencies] = useState([]);
    const [currencieId, setCurrenciId] = useState("")

    const [minPrice, setMinPrice] = useState("");
    const [maxPrice, setMaxPrice] = useState("");

    const [roomCount, setRoomCount] = useState("");
    const [facadeId, setFacadeId] = useState("");
    const [heatingId, setHeatingId] = useState("");

    const [minArea, setMinArea] = useState("");
    const [maxArea, setMaxArea] = useState("");

    const [minBuildingAge, setMinBuildingAge] = useState("");
    const [maxBuildingAge, setMaxBuildingAge] = useState("");

    const [landTitleTypeId, setLandTitleTypeId] = useState("");
    const [fieldTitleTypeId, setFieldTitleTypeId] = useState("");

    function resetFilter(){
        setCountryId("");
        setCityId("");
        setDistrictId("");
        setStreetId("");
        setCurrenciId("");
        setMinPrice("");
        setMaxPrice("");
        setRoomCount("");
        setFacadeId("");
        setHeatingId("");
        setMinArea("");
        setMaxArea("");
        setMaxBuildingAge("");
        setMaxBuildingAge("");
        setLandTitleTypeId("");
        setFieldTitleTypeId("");
        setPriceFilter(false);
        setCateFilter(false);
        setLocationFilter(false);
    }

    useEffect(() => {
        getAllCountries().then(setCountries)
    }, [])

    useEffect(() => {
        if (!countryId) return;
        getAllCities(countryId).then(setCities);
    }, [countryId]);

    useEffect(() => {
        if (!cityId) return;
        getAllDistricts(cityId).then(setDistrict);
    }, [cityId])

    useEffect(() => {
        if (!districtId) return;
        getAllStreets(districtId).then(setStreet)
    }, [districtId])

    useEffect(() => {
        getAllCurrencies().then(setCurrencies);
    }, [])

    const [propertiesType, setPropertiesType] = useState([])

    useEffect(() => {
        getAllPropertiesType().then(setPropertiesType)
    }, [])

    const [type, setType] = useState(typeId ? Number(typeId) : "All")

    useEffect(() => {
        setType(typeId ? Number(typeId) : "All")
    }, [typeId])

    const [filterOptions, setFilterOptions] = useState([]);

    useEffect(() => {
        if(type !== "All"){
            getAllFilterOptions(type).then(setFilterOptions)
        }
    }, [type])

    const findFilterParam = (title) =>
        filterOptions?.data?.flatMap(group => group.params || [])?.find(param => param.title === title);

    const [searchInput , setSearchInput] = useState("");
    const [selectedCategoryId, setSelectedCategoryId] = useState("");

    return (
        <>
            <div className="flex flex-col gap-2">
                <ul className='flex mt-10 max-w-full overflow-x-auto scrollbar-thin scrollbar-thumb-[#27C5D2] gap-2.5'>
                    <li>
                        <button onClick={() => {setType("All"); resetFilter()}} className={`px-7.5 py-2.5 font-semibold text-sm text-black cursor-pointer whitespace-nowrap hover:opacity-100 transition-opacity duration-300 ease-in-out focus:opacity-100 ${searchParams && type === "All" ? "bg-[#27c5d2] opacity-100 text-white rounded-lg" : "opacity-70"}`}>{translation?.data?.business?.all}</button>
                    </li>
                    {propertiesType?.map(item => (
                        (item.title !== "Projects" && item.title !== "Projeler" && item.title !== "Новостройки") ? (
                            <li key={item.id}>
                                <button onClick={() => {setType(item.id); resetFilter()}} className={`px-7.5 py-2.5 font-medium text-sm cursor-pointer whitespace-nowrap hover:opacity-100 transition-opacity duration-300 ease-in-out focus:opacity-100 ${searchParams && type === item.id ? "bg-[#27c5d2] opacity-100 text-white rounded-lg" : searchParams?.toString() ? "bg-[#f8f8f8] rounded-lg opacity-100" : "opacity-70"}`}>{item.title}</button>
                            </li>
                        ) : item.childrens?.map(child => (
                            <li key={child.id}>
                                <button onClick={() => {setType(child.id); resetFilter()}} className={`px-7.5 py-2.5 font-medium text-sm cursor-pointer whitespace-nowrap hover:opacity-100 transition-opacity duration-300 ease-in-out focus:opacity-100 ${searchParams && type === child.id ? "bg-[#27c5d2] opacity-100 text-white rounded-lg" : searchParams?.toString() ? "bg-[#f8f8f8] rounded-lg opacity-100" : "opacity-70"}`}>{child.title}</button>
                            </li>
                        ))
                    ))}
                </ul>
                {type === "All" && (
                    <form action={"/properties"} method="GET" className={`flex ${searchParams?.toString() ? "bg-[#f8f8f8]" : ""} max-[992px]:flex-col gap-2.5 p-3.75`}>
                        <input type="hidden" name="type_id" value={selectedCategoryId} />
                        <div className="flex-1 max-w-w-[calc(100%/3)] pr-2.5 border-r border-r-[#eeeeee] max-[992px]:border-r-0">
                            <label className="uppercase tracking-[0.3px] text-[13px] text-[#767676] font-semibold" htmlFor="">{translation?.data?.business?.categories}</label>
                            <div className="relative">
                                <button type="button" onClick={() => setCateFilter(prev => !prev)} className="flex justify-between px-1.5 cursor-pointer w-full">
                                    <p className="font-semibold text-base">{selectedCategoryId ? propertiesType.find(item => item.id === Number(selectedCategoryId))?.title :translation?.data?.business?.all}</p>
                                    <img className="w-4 h-4" src={downArrow} alt="" />
                                </button>
                                {cateFilter && <ul className="absolute w-full max-h-75 overflow-y-auto bg-white border z-50 border-[#eee] rounded-lg p-2">
                                    <li className="w-full py-1">
                                        <div className="m-2.5 max-w-full">
                                            <input value={searchInput} onChange={(e) => setSearchInput(e.target.value)} className="text-sm rounded-lg w-full py-1.25 px-2.5 placeholder:text-[#838383] bg-[#f8f8f8] focus:outline-none" type="text" placeholder={translation?.data?.business?.search_in_categories} />
                                        </div>
                                    </li>
                                    {propertiesType?.filter(item => item.title.toLowerCase().includes(searchInput.toLowerCase())).map(item => (
                                        <li className="w-full py-1" key={item.id}>
                                            <input checked={selectedCategoryId === item.id} onChange={() => { setSelectedCategoryId(item.id) }} name={`category-${item.id}`} id={`category-${item.id}`} className="peer cursor-pointer hidden select-none w-5 h-5" type="checkbox" />
                                            <label htmlFor={`category-${item.id}`} className="text-[#747474] flex items-center gap-2.5 text-sm ml-2 cursor-pointer font-medium select-none hover:text-black transition-colors duration-300 ease-in-out">
                                                <div className={`w-5 h-5 flex items-center justify-center rounded-sm border border-[#d9d9d9] ${selectedCategoryId === item.id ? "bg-[#27c5d2] text-[#27c5d2]" : ""}`}>
                                                    <img className="w-3 h-3" src={check} alt="" />
                                                </div>
                                                <p className={`${selectedCategoryId === item.id ? "text-[#27c5d2]" : ""}`}>{item.title}</p>
                                            </label>
                                        </li>
                                    ))}
                                </ul>}
                            </div>
                        </div>
                        <div className="flex-1  pr-2.5 border-r border-r-[#eeeeee] max-[992px]:border-r-0">
                            <label className="uppercase text-[13px] text-[#767676] font-semibold" htmlFor="">{translation?.data?.business?.sell_price}</label>
                            <div className="relative">
                                <button type="button" onClick={() => setPriceFilter(prev => !prev)} className="flex justify-between cursor-pointer w-full">
                                    <p className="text-base font-semibold">{(maxPrice || minPrice || currencieId) ? `${minPrice} - ${maxPrice} ${currencieId ? currencies?.find(item => item.id === Number(currencieId))?.code : ""}` : "-"}</p>
                                    <img className="w-4 h-4" src={downArrow} alt="" />
                                </button>
                                {priceFilter && <ul className="absolute w-full p-2.5 bg-white z-30">
                                    <li>
                                        <div className="border border-[#D9D9D9] rounded-lg p-1 mb-2.5">
                                            <div className="bg-[#d9d9d9] text-[#474747] text-center py-1.5 px-2.5 rounded-lg">{translation?.data?.business?.sell_price}</div>
                                        </div>
                                        <div>
                                            <div>
                                                <input name="min_sell_price" value={minPrice} onChange={(e) => setMinPrice(e.target.value)} className="border border-[#d9d9d9] py-1.5 px-3 w-full rounded-lg focus:outline-none" type="text" placeholder={translation?.data?.business?.min} />
                                            </div>
                                            <div>
                                                <input name="max_sell_price" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} className="border border-[#d9d9d9] py-1.5 px-3 w-full rounded-lg focus:outline-none" type="text" placeholder={translation?.data?.business?.max} />
                                            </div>
                                            <div>
                                                <select name="currency_id" value={currencieId} onChange={(e) => setCurrenciId(e.target.value)} className="appearance-none py-2 pl-3 pr-9 w-full border border-[#d9d9d9] rounded-lg" id="">
                                                    {currencies.map(item => (
                                                        <option key={item.id} value={item.id}>{item.code}</option>
                                                    ))}
                                                </select>
                                            </div>
                                        </div>
                                    </li>
                                </ul>}
                            </div>
                        </div>
                        <div className="flex-1 pr-2.5">
                            <label className="uppercase text-[13px] text-[#767676] font-semibold" htmlFor="">{translation?.data?.business?.location}</label>
                            <div className="relative">
                                <button type="button" onClick={() => setLocationFilter(prev => !prev)} className="flex justify-between px-1.5 cursor-pointer w-full">
                                    <p className="text-base text-start line-clamp-1 font-semibold">{(countryId || cityId || districtId || streetId) ? [
                                        countries?.data?.find(item => item.id === Number(countryId))?.title,
                                        cities?.find(item => item.id === Number(cityId))?.title,
                                        district?.find(item => item.id === Number(districtId))?.title,
                                        street?.find(item => item.id === Number(streetId))?.title,
                                    ].filter(Boolean).join(", ") : translation?.data?.business?.all}</p>
                                    <img className="w-4 h-4" src={downArrow} alt="" />
                                </button>
                                {locationFilter && <ul className="absolute w-full z-30 bg-white">
                                    <li className="py-1 px-4">
                                        <div>
                                            <div className="flex flex-col">
                                                <label className="text-sm text-[#747474]" htmlFor="">{translation?.data?.business?.choose?.country}</label>
                                                <select value={countryId} placeholder="{translation?.data?.business?.choose?.country}" onChange={(e) => setCountryId(e.target.value)} className="appearance-none py-1.5 pl-3 pr-9 border border-[#d9d9d9] rounded" name="country_id" id="">
                                                    <option value="" disabled>
                                                        {translation?.data?.business?.choose?.country}
                                                    </option>
                                                    {countries.data.map(item => (
                                                        <option key={item.id} value={item.id}>{item.title}</option>
                                                    ))}
                                                </select>
                                            </div>
                                            <div className="flex flex-col">
                                                <label className="text-sm text-[#747474]" htmlFor="">{translation?.data?.business?.choose?.city}</label>
                                                <select value={cityId} onChange={(e) => setCityId(e.target.value)} className="appearance-none py-1.5 pl-3 pr-9 border border-[#d9d9d9] rounded" name="city_id" id="">
                                                    <option value="" disabled>
                                                        {translation?.data?.business?.choose?.city}
                                                    </option>
                                                    {cities.map(item => (
                                                        <option key={item.id} value={item.id}>{item.title}</option>
                                                    ))}
                                                </select>
                                            </div>
                                            <div className="flex flex-col">
                                                <label className="text-sm text-[#747474]" htmlFor="">{translation?.data?.business?.choose?.district}</label>
                                                <select value={districtId} onChange={(e) => setDistrictId(e.target.value)} className="appearance-none py-1.5 pl-3 pr-9 border border-[#d9d9d9] rounded" name="district_id" id="">
                                                    <option value="" disabled>
                                                        {translation?.data?.business?.choose?.district}
                                                    </option>
                                                    {district.map(item => (
                                                        <option key={item.id} value={item.id}>{item.title}</option>
                                                    ))}
                                                </select>
                                            </div>
                                            <div className="flex flex-col">
                                                <label className="text-sm text-[#747474]" htmlFor="">{translation?.data?.business?.choose?.street}</label>
                                                <select value={streetId} onChange={(e) => setStreetId(e.target.value)} className="appearance-none py-1.5 pl-3 pr-9 border border-[#d9d9d9] rounded" name="street_id" id="">
                                                    <option value="" disabled>
                                                        {translation?.data?.business?.choose?.street}
                                                    </option>
                                                    {street.map(item => (
                                                        <option key={item.id} value={item.id}>{item.title}</option>
                                                    ))}
                                                </select>
                                            </div>
                                        </div>
                                    </li>
                                </ul>}
                            </div>
                        </div>
                        <div>
                            <button className="bg-[#27C5D2] max-[992px]:w-full max-[992px]:rounded-lg text-white h-full w-full py-2 px-5 rounded-r-lg font-semibold text-sm cursor-pointer hover:bg-[#026872] transition-colors duration-300 ease-in-out">{translation?.data?.business?.filter_apply}</button>
                        </div>
                    </form>)}
                {type === 27 && (
                    <form action={"/properties"} method="GET" className={`flex max-[992px]:flex-col ${searchParams?.toString() ? "bg-[#f8f8f8]" : ""}  gap-2.5 p-3.75`}>
                        <input type="hidden" name="type_id" value={type} />
                        <div className="flex-1 max-w-full pr-2.5 border-r border-r-[#eeeeee] max-[992px]:border-r-0">
                            <label className="uppercase text-[13px] text-[#767676] font-semibold" htmlFor="">{translation?.data?.business?.sell_price}</label>
                            <div className="relative">
                                <button type="button" onClick={() => setPriceFilter(prev => !prev)} className="flex justify-between cursor-pointer w-full">
                                    <p className="text-base font-semibold">{(maxPrice || minPrice || currencieId) ? `${minPrice} - ${maxPrice} ${currencieId ? currencies?.find(item => item.id === Number(currencieId))?.code : ""}` : "-"}</p>
                                    <img className="w-4 h-4" src={downArrow} alt="" />
                                </button>
                                {priceFilter && <ul className="absolute w-full p-2.5 z-30 bg-white">
                                    <li>
                                        <div className="border border-[#D9D9D9] rounded-lg p-1 mb-2.5">
                                            <div className="bg-[#d9d9d9] text-[#474747] text-center py-1.5 px-2.5 rounded-lg">{translation?.data?.business?.sell_price}</div>
                                        </div>
                                        <div>
                                            <div>
                                                <input name="min_price" value={minPrice} onChange={(e) => setMinPrice(e.target.value)} className="border border-[#d9d9d9] py-1.5 px-3 w-full rounded-lg focus:outline-none" type="text" placeholder={translation?.data?.business?.min} />
                                            </div>
                                            <div>
                                                <input name="max_price" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} className="border border-[#d9d9d9] py-1.5 px-3 w-full rounded-lg focus:outline-none" type="text" placeholder={translation?.data?.business?.max} />
                                            </div>
                                            <div>
                                                <select name="currency_id" value={currencieId} onChange={(e) => setCurrenciId(e.target.value)} className="appearance-none py-2 pl-3 pr-9 w-full border border-[#d9d9d9] rounded-lg" id="">
                                                    {currencies.map(item => (
                                                        <option key={item.id} value={item.id}>{item.code}</option>
                                                    ))}
                                                </select>
                                            </div>
                                        </div>
                                    </li>
                                </ul>}
                            </div>
                        </div>
                        <div className="flex-1 max-w-full pr-2.5 border-r border-r-[#eeeeee] max-[992px]:border-r-0">
                            <label className="uppercase text-[13px] text-[#767676] font-semibold" htmlFor="">{translation?.data?.business?.location}</label>
                            <div className="relative">
                                <button type="button" onClick={() => setLocationFilter(prev => !prev)} className="flex justify-between cursor-pointer w-full">
                                    <p className="text-base text-start line-clamp-1 font-semibold">{(countryId || cityId || districtId || streetId) ? [
                                        countries?.data?.find(item => item.id === Number(countryId))?.title,
                                        cities?.find(item => item.id === Number(cityId))?.title,
                                        district?.find(item => item.id === Number(districtId))?.title,
                                        street?.find(item => item.id === Number(streetId))?.title,
                                    ].filter(Boolean).join(", ") : translation?.data?.business?.all}</p>
                                    <img className="w-4 h-4" src={downArrow} alt="" />
                                </button>
                                {locationFilter && <ul className="absolute w-full z-30 bg-white">
                                    <li className="py-1 px-4">
                                        <div>
                                            <div className="flex flex-col">
                                                <label className="text-sm text-[#747474]" htmlFor="">{translation?.data?.business?.choose?.country}</label>
                                                <select value={countryId} placeholder="{translation?.data?.business?.choose?.country}" onChange={(e) => setCountryId(e.target.value)} className="appearance-none py-1.5 pl-3 pr-9 border border-[#d9d9d9] rounded" name="country_id" id="">
                                                    <option value="" disabled>
                                                        {translation?.data?.business?.choose?.country}
                                                    </option>
                                                    {countries.data.map(item => (
                                                        <option key={item.id} value={item.id}>{item.title}</option>
                                                    ))}
                                                </select>
                                            </div>
                                            <div className="flex flex-col">
                                                <label className="text-sm text-[#747474]" htmlFor="">{translation?.data?.business?.choose?.city}</label>
                                                <select value={cityId} onChange={(e) => setCityId(e.target.value)} className="appearance-none py-1.5 pl-3 pr-9 border border-[#d9d9d9] rounded" name="city_id" id="">
                                                    <option value="" disabled>
                                                        {translation?.data?.business?.choose?.city}
                                                    </option>
                                                    {cities.map(item => (
                                                        <option key={item.id} value={item.id}>{item.title}</option>
                                                    ))}
                                                </select>
                                            </div>
                                            <div className="flex flex-col">
                                                <label className="text-sm text-[#747474]" htmlFor="">{translation?.data?.business?.choose?.district}</label>
                                                <select value={districtId} onChange={(e) => setDistrictId(e.target.value)} className="appearance-none py-1.5 pl-3 pr-9 border border-[#d9d9d9] rounded" name="district_id" id="">
                                                    <option value="" disabled>
                                                        {translation?.data?.business?.choose?.district}
                                                    </option>
                                                    {district.map(item => (
                                                        <option key={item.id} value={item.id}>{item.title}</option>
                                                    ))}
                                                </select>
                                            </div>
                                            <div className="flex flex-col">
                                                <label className="text-sm text-[#747474]" htmlFor="">{translation?.data?.business?.choose?.street}</label>
                                                <select value={streetId} onChange={(e) => setStreetId(e.target.value)} className="appearance-none py-1.5 pl-3 pr-9 border border-[#d9d9d9] rounded" name="street_id" id="">
                                                    <option value="" disabled>
                                                        {translation?.data?.business?.choose?.street}
                                                    </option>
                                                    {street.map(item => (
                                                        <option key={item.id} value={item.id}>{item.title}</option>
                                                    ))}
                                                </select>
                                            </div>
                                        </div>
                                    </li>
                                </ul>}
                            </div>
                        </div>
                        <div className="flex-1 max-w-full pr-2.5 border-r border-r-[#eeeeee] max-[992px]:border-r-0">
                            <label className="uppercase text-[13px] text-[#767676] font-semibold" htmlFor="">Oda Sayısı</label>
                            <div className="flex justify-between cursor-pointer w-full">
                                <select name={findFilterParam("Oda Sayısı")?.id ? `details[${findFilterParam("Oda Sayısı").id}]` : undefined} value={roomCount} onChange={(e) => setRoomCount(e.target.value)} className="appearance-none font-semibold text-base w-full cursor-pointer">
                                    <option value="">{translation?.data?.business?.all}</option>
                                    {findFilterParam("Oda Sayısı")?.options?.map(item => (
                                        <option key={item.id} value={item.id}>{item.title}</option>
                                    ))}
                                </select>
                            </div>
                        </div>
                        <div className="flex-1 max-w-full pr-2.5 border-r border-r-[#eeeeee] max-[992px]:border-r-0">
                            <label className="uppercase text-[13px] text-[#767676] font-semibold" htmlFor="">Cephe</label>
                            <div className="flex justify-between cursor-pointer w-full">
                                <select name={findFilterParam("Cephe")?.id ? `details[${findFilterParam("Cephe").id}]` : undefined} value={facadeId} onChange={(e) => setFacadeId(e.target.value)} className="appearance-none font-semibold text-vase w-full cursor-pointer">
                                    <option value="">{translation?.data?.business?.all}</option>
                                    {findFilterParam("Cephe")?.options?.map((item) => (
                                        <option key={item.id} value={item.id}>
                                            {item.title}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>
                        <div className="flex-1 max-w-full pr-2.5 border-r border-r-[#eeeeee] max-[992px]:border-r-0">
                            <label className="uppercase text-[13px] text-[#767676] font-semibold" htmlFor="">Isıtma sistemi</label>
                            <div className="flex justify-between cursor-pointer w-full">
                                <select name={findFilterParam("Isıtma Sistemi")?.id ? `details[${findFilterParam("Isıtma Sistemi").id}]` : undefined} value={heatingId} onChange={(e) => setHeatingId(e.target.value)} className="appearance-none font-semibold text-base w-full cursor-pointer">
                                    <option value="">{translation?.data?.business?.all}</option>
                                    {findFilterParam("Isıtma Sistemi")?.options?.map((item) => (
                                        <option key={item.id} value={item.id}>
                                            {item.title}
                                        </option>
                                    ))}
                                </select>
                            </div>
                        </div>
                        <div>
                            <button className="bg-[#27C5D2] max-[992px]:w-full max-[992px]:rounded-lg text-white h-full py-2 px-5 rounded-r-lg font-semibold text-sm cursor-pointer hover:bg-[#026872] transition-colors duration-300 ease-in-out">{translation?.data?.business?.filter_apply}</button>
                        </div>
                    </form>
                )}
                {type === 35 && (
                    <form action={"/properties"} method="GET" className="flex max-[992px]:flex-col gap-2.5 p-3.75">
                        <input type="hidden" name="type_id" value={type} />
                        <div className="flex-1 max-w-[20%] pr-2.5 border-r border-r-[#eeeeee] max-[992px]:border-r-0">
                            <label className="uppercase text-[13px] text-[#767676] font-semibold" htmlFor="">{translation?.data?.business?.sell_price}</label>
                            <div className="relative">
                                <button type="button" onClick={() => setPriceFilter(prev => !prev)} className="flex justify-between cursor-pointer w-full">
                                    <p className="text-base font-semibold">{(maxPrice || minPrice || currencieId) ? `${minPrice} - ${maxPrice} ${currencieId ? currencies?.find(item => item.id === Number(currencieId))?.code : ""}` : "-"}</p>
                                    <img className="w-4 h-4" src={downArrow} alt="" />
                                </button>
                                {priceFilter && <ul className="absolute z-30 w-full p-2.5 bg-white">
                                    <li>
                                        <div className="border border-[#D9D9D9] rounded-lg p-1 mb-2.5">
                                            <div className="bg-[#d9d9d9] text-[#474747] text-center py-1.5 px-2.5 rounded-lg">{translation?.data?.business?.sell_price}</div>
                                        </div>
                                        <div>
                                            <div>
                                                <input name="min_price" value={minPrice} onChange={(e) => setMinPrice(e.target.value)} className="border border-[#d9d9d9] py-1.5 px-3 w-full rounded-lg focus:outline-none" type="text" placeholder={translation?.data?.business?.min} />
                                            </div>
                                            <div>
                                                <input name="max_price" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} className="border border-[#d9d9d9] py-1.5 px-3 w-full rounded-lg focus:outline-none" type="text" placeholder={translation?.data?.business?.max} />
                                            </div>
                                            <div>
                                                <select name="currency_id" value={currencieId} onChange={(e) => setCurrenciId(e.target.value)} className="appearance-none py-2 pl-3 pr-9 w-full border border-[#d9d9d9] rounded-lg" id="">
                                                    {currencies.map(item => (
                                                        <option key={item.id} value={item.id}>{item.code}</option>
                                                    ))}
                                                </select>
                                            </div>
                                        </div>
                                    </li>
                                </ul>}
                            </div>
                        </div>
                        <div className="flex-1 max-w-[20%] pr-2.5 border-r border-r-[#eeeeee] max-[992px]:border-r-0">
                            <label className="uppercase text-[13px] text-[#767676] font-semibold" htmlFor="">{translation?.data?.business?.location}</label>
                            <div className="relative">
                                <button type="button" onClick={() => setLocationFilter(prev => !prev)} className="flex justify-between cursor-pointer w-full">
                                    <p className="text-base text-start line-clamp-1 font-semibold">{(countryId || cityId || districtId || streetId) ? [
                                        countries?.data?.find(item => item.id === Number(countryId))?.title,
                                        cities?.find(item => item.id === Number(cityId))?.title,
                                        district?.find(item => item.id === Number(districtId))?.title,
                                        street?.find(item => item.id === Number(streetId))?.title,
                                    ].filter(Boolean).join(", ") : translation?.data?.business?.all}</p>
                                    <img className="w-4 h-4" src={downArrow} alt="" />
                                </button>
                                {locationFilter && <ul className="absolute z-30 w-full bg-white">
                                    <li className="py-1 px-4">
                                        <div>
                                            <div className="flex flex-col">
                                                <label className="text-sm text-[#747474]" htmlFor="">{translation?.data?.business?.choose?.country}</label>
                                                <select value={countryId} placeholder="{translation?.data?.business?.choose?.country}" onChange={(e) => setCountryId(e.target.value)} className="appearance-none py-1.5 pl-3 pr-9 border border-[#d9d9d9] rounded" name="country_id" id="">
                                                    <option value="" disabled>
                                                        {translation?.data?.business?.choose?.country}
                                                    </option>
                                                    {countries.data.map(item => (
                                                        <option key={item.id} value={item.id}>{item.title}</option>
                                                    ))}
                                                </select>
                                            </div>
                                            <div className="flex flex-col">
                                                <label className="text-sm text-[#747474]" htmlFor="">{translation?.data?.business?.choose?.city}</label>
                                                <select value={cityId} onChange={(e) => setCityId(e.target.value)} className="appearance-none py-1.5 pl-3 pr-9 border border-[#d9d9d9] rounded" name="city_id" id="">
                                                    <option value="" disabled>
                                                        {translation?.data?.business?.choose?.city}
                                                    </option>
                                                    {cities.map(item => (
                                                        <option key={item.id} value={item.id}>{item.title}</option>
                                                    ))}
                                                </select>
                                            </div>
                                            <div className="flex flex-col">
                                                <label className="text-sm text-[#747474]" htmlFor="">{translation?.data?.business?.choose?.district}</label>
                                                <select value={districtId} onChange={(e) => setDistrictId(e.target.value)} className="appearance-none py-1.5 pl-3 pr-9 border border-[#d9d9d9] rounded" name="district_id" id="">
                                                    <option value="" disabled>
                                                        {translation?.data?.business?.choose?.district}
                                                    </option>
                                                    {district.map(item => (
                                                        <option key={item.id} value={item.id}>{item.title}</option>
                                                    ))}
                                                </select>
                                            </div>
                                            <div className="flex flex-col">
                                                <label className="text-sm text-[#747474]" htmlFor="">{translation?.data?.business?.choose?.street}</label>
                                                <select value={streetId} onChange={(e) => setStreetId(e.target.value)} className="appearance-none py-1.5 pl-3 pr-9 border border-[#d9d9d9] rounded" name="street_id" id="">
                                                    <option value="" disabled>
                                                        {translation?.data?.business?.choose?.street}
                                                    </option>
                                                    {street.map(item => (
                                                        <option key={item.id} value={item.id}>{item.title}</option>
                                                    ))}
                                                </select>
                                            </div>
                                        </div>
                                    </li>
                                </ul>}
                            </div>
                        </div>
                        <div className="flex-1 max-w-[20%] pr-2.5 border-r border-r-[#eeeeee] max-[992px]:border-r-0">
                            <label className="uppercase text-base text-[#767676] font-semibold" htmlFor="">Oda Sayısı</label>
                            <div className="flex justify-between cursor-pointer w-full">
                                <select name={findFilterParam("Oda Sayısı")?.id ? `details[${findFilterParam("Oda Sayısı").id}]` : undefined} value={roomCount} onChange={(e) => setRoomCount(e.target.value)} className="appearance-none font-semibold text-base w-full cursor-pointer">
                                    <option value="">{translation?.data?.business?.all}</option>
                                    {findFilterParam("Oda Sayısı")?.options?.map(item => (
                                        <option key={item.id} value={item.id}>{item.title}</option>
                                    ))}
                                </select>
                            </div>
                        </div>
                        <div className="flex-1 pr-2.5 max-[992px]:border-r-0">
                            <label className="uppercase text-[13px] text-[#767676] font-semibold" htmlFor="">inşaat bitiş tarihi</label>
                            <div className="flex justify-between cursor-pointer w-full">
                                <input type="date" name="" id="" />
                                <input type="date" />
                            </div>
                        </div>
                        <div>
                            <button className="bg-[#27C5D2] max-[992px]:w-full max-[992px]:rounded-lg text-white h-full py-2 px-5 rounded-r-lg font-semibold text-sm cursor-pointer hover:bg-[#026872] transition-colors duration-300 ease-in-out">{translation?.data?.business?.filter_apply}</button>
                        </div>
                    </form>
                )}
                {type === 21 && (
                    <form action={"/properties"} method="GET" className={`flex max-[992px]:flex-col ${searchParams?.toString() ? "bg-[#f8f8f8]" : ""} gap-2.5 p-3.75`}>
                        <input type="hidden" name="type_id" value={type} />
                        <div className="flex-1 max-w-full pr-2.5 border-r border-r-[#eeeeee] max-[992px]:border-r-0">
                            <label className="uppercase text-[13px] text-[#767676] font-semibold" htmlFor="">{translation?.data?.business?.sell_price}</label>
                            <div className="relative">
                                <button type="button" onClick={() => setPriceFilter(prev => !prev)} className="flex justify-between cursor-pointer w-full">
                                    <p className="text-base font-semibold">{(maxPrice || minPrice || currencieId) ? `${minPrice} - ${maxPrice} ${currencieId ? currencies?.find(item => item.id === Number(currencieId))?.code : ""}` : "-"}</p>
                                    <img className="w-4 h-4" src={downArrow} alt="" />
                                </button>
                                {priceFilter && <ul className="absolute z-30 w-full p-2.5 bg-white">
                                    <li>
                                        <div className="border border-[#D9D9D9] rounded-lg p-1 mb-2.5">
                                            <div className="bg-[#d9d9d9] text-[#474747] text-center py-1.5 px-2.5 rounded-lg">{translation?.data?.business?.sell_price}</div>
                                        </div>
                                        <div>
                                            <div>
                                                <input name="min_price" value={minPrice} onChange={(e) => setMinPrice(e.target.value)} className="border border-[#d9d9d9] py-1.5 px-3 w-full rounded-lg focus:outline-none" type="text" placeholder={translation?.data?.business?.min} />
                                            </div>
                                            <div>
                                                <input name="max_price" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} className="border border-[#d9d9d9] py-1.5 px-3 w-full rounded-lg focus:outline-none" type="text" placeholder={translation?.data?.business?.max} />
                                            </div>
                                            <div>
                                                <select name="currency_id" value={currencieId} onChange={(e) => setCurrenciId(e.target.value)} className="appearance-none py-2 pl-3 pr-9 w-full border border-[#d9d9d9] rounded-lg" id="">
                                                    {currencies.map(item => (
                                                        <option key={item.id} value={item.id}>{item.code}</option>
                                                    ))}
                                                </select>
                                            </div>
                                        </div>
                                    </li>
                                </ul>}
                            </div>
                        </div>
                        <div className="flex-1 max-w-full pr-2.5 border-r border-r-[#eeeeee] max-[992px]:border-r-0">
                            <label className="uppercase text-[13px] text-[#767676] font-semibold" htmlFor="">{translation?.data?.business?.location}</label>
                            <div className="relative">
                                <button type="button" onClick={() => setLocationFilter(prev => !prev)} className="flex justify-between cursor-pointer w-full">
                                    <p className="text-base text-start line-clamp-1 font-semibold">{(countryId || cityId || districtId || streetId) ? [
                                        countries?.data?.find(item => item.id === Number(countryId))?.title,
                                        cities?.find(item => item.id === Number(cityId))?.title,
                                        district?.find(item => item.id === Number(districtId))?.title,
                                        street?.find(item => item.id === Number(streetId))?.title,
                                    ].filter(Boolean).join(", ") : translation?.data?.business?.all}</p>
                                    <img className="w-4 h-4" src={downArrow} alt="" />
                                </button>
                                {locationFilter && <ul className="absolute z-30 w-full bg-white">
                                    <li className="py-1 px-4">
                                        <div>
                                            <div className="flex flex-col">
                                                <label className="text-sm text-[#747474]" htmlFor="">{translation?.data?.business?.choose?.country}</label>
                                                <select value={countryId} placeholder="{translation?.data?.business?.choose?.country}" onChange={(e) => setCountryId(e.target.value)} className="appearance-none py-1.5 pl-3 pr-9 border border-[#d9d9d9] rounded" name="country_id" id="">
                                                    <option value="" disabled>
                                                        {translation?.data?.business?.choose?.country}
                                                    </option>
                                                    {countries.data.map(item => (
                                                        <option key={item.id} value={item.id}>{item.title}</option>
                                                    ))}
                                                </select>
                                            </div>
                                            <div className="flex flex-col">
                                                <label className="text-sm text-[#747474]" htmlFor="">{translation?.data?.business?.choose?.city}</label>
                                                <select value={cityId} onChange={(e) => setCityId(e.target.value)} className="appearance-none py-1.5 pl-3 pr-9 border border-[#d9d9d9] rounded" name="city_id" id="">
                                                    <option value="" disabled>
                                                        {translation?.data?.business?.choose?.city}
                                                    </option>
                                                    {cities.map(item => (
                                                        <option key={item.id} value={item.id}>{item.title}</option>
                                                    ))}
                                                </select>
                                            </div>
                                            <div className="flex flex-col">
                                                <label className="text-sm text-[#747474]" htmlFor="">{translation?.data?.business?.choose?.district}</label>
                                                <select value={districtId} onChange={(e) => setDistrictId(e.target.value)} className="appearance-none py-1.5 pl-3 pr-9 border border-[#d9d9d9] rounded" name="district_id" id="">
                                                    <option value="" disabled>
                                                        {translation?.data?.business?.choose?.district}
                                                    </option>
                                                    {district.map(item => (
                                                        <option key={item.id} value={item.id}>{item.title}</option>
                                                    ))}
                                                </select>
                                            </div>
                                            <div className="flex flex-col">
                                                <label className="text-sm text-[#747474]" htmlFor="">{translation?.data?.business?.choose?.street}</label>
                                                <select value={streetId} onChange={(e) => setStreetId(e.target.value)} className="appearance-none py-1.5 pl-3 pr-9 border border-[#d9d9d9] rounded" name="street_id" id="">
                                                    <option value="" disabled>
                                                        {translation?.data?.business?.choose?.street}
                                                    </option>
                                                    {street.map(item => (
                                                        <option key={item.id} value={item.id}>{item.title}</option>
                                                    ))}
                                                </select>
                                            </div>
                                        </div>
                                    </li>
                                </ul>}
                            </div>
                        </div>
                        <div className="flex-1 max-w-full pr-2.5 border-r border-r-[#eeeeee] max-[992px]:border-r-0">
                            <label className="uppercase text-[13px] text-[#767676] font-semibold" htmlFor="">Oda Sayısı</label>
                            <div className="flex justify-between cursor-pointer w-full">
                                <select name={findFilterParam("Oda Sayısı")?.id ? `details[${findFilterParam("Oda Sayısı").id}]` : undefined} value={roomCount} onChange={(e) => setRoomCount(e.target.value)} className="appearance-none font-semibold text-base w-full cursor-pointer">
                                    <option value="">Oda Sayısı</option>
                                    {findFilterParam("Oda Sayısı")?.options?.map(item => (
                                        <option key={item.id} value={item.id}>{item.title}</option>
                                    ))}
                                </select>
                            </div>
                        </div>
                        <div className="flex-1 max-w-full pr-2.5 border-r border-r-[#eeeeee] max-[992px]:border-r-0">
                            <label className="uppercase text-[13px] text-[#767676] font-semibold" htmlFor="">MetreKare</label>
                            <div type="button" className="flex justify-between cursor-pointer w-full">
                                <input name="min_area" value={minArea} onChange={(e) => setMinArea(e.target.value)} className="appearance-none text-sm flex-1 focus:outline-none" type="number" placeholder="min" />
                                <input name="max_area" value={maxArea} onChange={(e) => setMaxArea(e.target.value)} className="appearance-none text-sm flex-1 focus:outline-none" type="number" placeholder="max" />
                            </div>
                        </div>
                        <div className="flex-1 max-w-full pr-2.5 border-r border-r-[#eeeeee] max-[992px]:border-r-0">
                            <label className="uppercase text-[13px] text-[#767676] font-semibold" htmlFor="">bina yaşı</label>
                            <div type="button" className="flex justify-between cursor-pointer flex-1">
                                <input name="min_building_age" min={0} value={minBuildingAge} onChange={(e) => setMinBuildingAge(e.target.value)} className="appearance-none text-sm flex-1 focus:outline-none" type="number" placeholder="min" />
                                <input name="max_building_age" value={maxBuildingAge} onChange={(e) => setMaxBuildingAge(e.target.value)} className="appearance-none text-sm flex-1 focus:outline-none" type="number" placeholder="max" />
                            </div>
                        </div>
                        <div>
                            <button className="bg-[#27C5D2] max-[992px]:w-full max-[992px]:rounded-lg text-white h-full py-2 px-5 rounded-r-lg font-semibold text-sm cursor-pointer hover:bg-[#026872] transition-colors duration-300 ease-in-out">{translation?.data?.business?.filter_apply}</button>
                        </div>
                    </form>
                )}
                {type === 34 && (
                    <form action={"/properties"} method="GET" className={`flex gap-2.5 ${searchParams?.toString() ? "bg-[#f8f8f8]" : ""} max-[992px]:flex-col p-3.75 w-full`}>
                        <input type="hidden" name="type_id" value={type} />
                        <div className="flex-1 max-w-full pr-2.5 border-r border-r-[#eeeeee] max-[992px]:border-r-0">
                            <label className="uppercase text-[13px] text-[#767676] font-semibold" htmlFor="">{translation?.data?.business?.sell_price}</label>
                            <div className="relative">
                                <button type="button" onClick={() => setPriceFilter(prev => !prev)} className="flex justify-between cursor-pointer w-full">
                                    <p className="text-base font-semibold">{(maxPrice || minPrice || currencieId) ? `${minPrice} - ${maxPrice} ${currencieId ? currencies?.find(item => item.id === Number(currencieId))?.code : ""}` : "-"}</p>
                                    <img className="w-4 h-4" src={downArrow} alt="" />
                                </button>
                                {priceFilter && <ul className="absolute z-30 w-full p-2.5 bg-white">
                                    <li>
                                        <div className="border border-[#D9D9D9] rounded-lg p-1 mb-2.5">
                                            <div className="bg-[#d9d9d9] text-[#474747] text-center py-1.5 px-2.5 rounded-lg">{translation?.data?.business?.sell_price}</div>
                                        </div>
                                        <div>
                                            <div>
                                                <input name="min_price" value={minPrice} onChange={(e) => setMinPrice(e.target.value)} className="border border-[#d9d9d9] py-1.5 px-3 w-full rounded-lg focus:outline-none" type="text" placeholder={translation?.data?.business?.min} />
                                            </div>
                                            <div>
                                                <input name="max_price" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} className="border border-[#d9d9d9] py-1.5 px-3 w-full rounded-lg focus:outline-none" type="text" placeholder={translation?.data?.business?.max} />
                                            </div>
                                            <div>
                                                <select name="currency_id" value={currencieId} onChange={(e) => setCurrenciId(e.target.value)} className="appearance-none py-2 pl-3 pr-9 w-full border border-[#d9d9d9] rounded-lg" id="">
                                                    {currencies.map(item => (
                                                        <option key={item.id} value={item.id}>{item.code}</option>
                                                    ))}
                                                </select>
                                            </div>
                                        </div>
                                    </li>
                                </ul>}
                            </div>
                        </div>
                        <div className="flex-1 pr-2.5">
                            <label className="uppercase text-[13px] text-[#767676] font-semibold" htmlFor="">{translation?.data?.business?.location}</label>
                            <div className="relative">
                                <button type="button" onClick={() => setLocationFilter(prev => !prev)} className="flex justify-between cursor-pointer w-full">
                                    <p className="text-base text-start line-clamp-1 font-semibold">{(countryId || cityId || districtId || streetId) ? [
                                        countries?.data?.find(item => item.id === Number(countryId))?.title,
                                        cities?.find(item => item.id === Number(cityId))?.title,
                                        district?.find(item => item.id === Number(districtId))?.title,
                                        street?.find(item => item.id === Number(streetId))?.title,
                                    ].filter(Boolean).join(", ") : translation?.data?.business?.all}</p>
                                    <img className="w-4 h-4" src={downArrow} alt="" />
                                </button>
                                {locationFilter && <ul className="absolute rounded-lg z-30 w-full bg-white">
                                    <li className="py-1 px-4">
                                        <div>
                                            <div className="flex flex-col">
                                                <label className="text-sm text-[#747474]" htmlFor="">{translation?.data?.business?.choose?.country}</label>
                                               <select value={countryId} placeholder="{translation?.data?.business?.choose?.country}" onChange={(e) => setCountryId(e.target.value)} className="appearance-none py-1.5 pl-3 pr-9 border border-[#d9d9d9] rounded" name="country_id" id="">
                                                    <option value="" disabled>
                                                        {translation?.data?.business?.choose?.country}
                                                    </option>
                                                    {countries.data.map(item => (
                                                        <option key={item.id} value={item.id}>{item.title}</option>
                                                    ))}
                                                </select>
                                            </div>
                                            <div className="flex flex-col">
                                                <label className="text-sm text-[#747474]" htmlFor="">{translation?.data?.business?.choose?.city}</label>
                                                <select value={cityId} onChange={(e) => setCityId(e.target.value)} className="appearance-none py-1.5 pl-3 pr-9 border border-[#d9d9d9] rounded" name="city_id" id="">
                                                    <option value="" disabled>
                                                        {translation?.data?.business?.choose?.city}
                                                    </option>
                                                    {cities.map(item => (
                                                        <option key={item.id} value={item.id}>{item.title}</option>
                                                    ))}
                                                </select>
                                            </div>
                                            <div className="flex flex-col">
                                                <label className="text-sm text-[#747474]" htmlFor="">{translation?.data?.business?.choose?.district}</label>
                                                <select value={districtId} onChange={(e) => setDistrictId(e.target.value)} className="appearance-none py-1.5 pl-3 pr-9 border border-[#d9d9d9] rounded" name="district_id" id="">
                                                    <option value="" disabled>
                                                        {translation?.data?.business?.choose?.district}
                                                    </option>
                                                    {district.map(item => (
                                                        <option key={item.id} value={item.id}>{item.title}</option>
                                                    ))}
                                                </select>
                                            </div>
                                            <div className="flex flex-col">
                                                <label className="text-sm text-[#747474]" htmlFor="">{translation?.data?.business?.choose?.street}</label>
                                                <select value={streetId} onChange={(e) => setStreetId(e.target.value)} className="appearance-none py-1.5 pl-3 pr-9 border border-[#d9d9d9] rounded" name="street_id" id="">
                                                    <option value="" disabled>
                                                        {translation?.data?.business?.choose?.street}
                                                    </option>
                                                    {street.map(item => (
                                                        <option key={item.id} value={item.id}>{item.title}</option>
                                                    ))}
                                                </select>
                                            </div>
                                        </div>
                                    </li>
                                </ul>}
                            </div>
                        </div>
                        <div>
                            <button className="bg-[#27C5D2] max-[992px]:w-full max-[992px]:rounded-lg text-white h-full py-2 px-5 rounded-r-lg font-semibold text-sm cursor-pointer hover:bg-[#026872] transition-colors duration-300 ease-in-out">{translation?.data?.business?.filter_apply}</button>
                        </div>
                    </form>
                )}
                {type === 9 && (
                    <form action={"/properties"} method="GET" className={`flex gap-2.5 ${searchParams?.toString() ? "bg-[#f8f8f8]" : ""} max-[992px]:flex-col p-3.75`}>
                        <input type="hidden" name="type_id" value={type} />
                        <div className="flex-1 max-w-full pr-2.5 border-r border-r-[#eeeeee] max-[992px]:border-r-0">
                            <label className="uppercase text-[13px] text-[#767676] font-semibold" htmlFor="">{translation?.data?.business?.sell_price}</label>
                            <div className="relative">
                                <button type="button" onClick={() => setPriceFilter(prev => !prev)} className="flex justify-between cursor-pointer w-full">
                                    <p className="text-base font-semibold">{(maxPrice || minPrice || currencieId) ? `${minPrice} - ${maxPrice} ${currencieId ? currencies?.find(item => item.id === Number(currencieId))?.code : ""}` : "-"}</p>
                                    <img className="w-4 h-4" src={downArrow} alt="" />
                                </button>
                                {priceFilter && <ul className="absolute w-full z-30 p-2.5 bg-white">
                                    <li>
                                        <div className="border border-[#D9D9D9] rounded-lg p-1 mb-2.5">
                                            <div className="bg-[#d9d9d9] text-[#474747] text-center py-1.5 px-2.5 rounded-lg">{translation?.data?.business?.sell_price}</div>
                                        </div>
                                        <div>
                                            <div>
                                                <input name="min_price" value={minPrice} onChange={(e) => setMinPrice(e.target.value)} className="border border-[#d9d9d9] py-1.5 px-3 w-full rounded-lg focus:outline-none" type="text" placeholder={translation?.data?.business?.min} />
                                            </div>
                                            <div>
                                                <input name="max_price" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} className="border border-[#d9d9d9] py-1.5 px-3 w-full rounded-lg focus:outline-none" type="text" placeholder={translation?.data?.business?.max} />
                                            </div>
                                            <div>
                                                <select name="currency_id" value={currencieId} onChange={(e) => setCurrenciId(e.target.value)} className="appearance-none py-2 pl-3 pr-9 w-full border border-[#d9d9d9] rounded-lg" id="">
                                                    {currencies.map(item => (
                                                        <option key={item.id} value={item.id}>{item.code}</option>
                                                    ))}
                                                </select>
                                            </div>
                                        </div>
                                    </li>
                                </ul>}
                            </div>
                        </div>
                        <div className="flex-1 max-w-full pr-2.5">
                            <label className="uppercase text-[13px] text-[#767676] font-semibold" htmlFor="">{translation?.data?.business?.location}</label>
                            <div className="relative">
                                <button type="button" onClick={() => setLocationFilter(prev => !prev)} className="flex justify-between cursor-pointer w-full">
                                    <p className="text-base text-start line-clamp-1 font-semibold">{(countryId || cityId || districtId || streetId) ? [
                                        countries?.data?.find(item => item.id === Number(countryId))?.title,
                                        cities?.find(item => item.id === Number(cityId))?.title,
                                        district?.find(item => item.id === Number(districtId))?.title,
                                        street?.find(item => item.id === Number(streetId))?.title,
                                    ].filter(Boolean).join(", ") : translation?.data?.business?.all}</p>
                                    <img className="w-4 h-4" src={downArrow} alt="" />
                                </button>
                                {locationFilter && <ul className="absolute z-30 w-full bg-white">
                                    <li className="py-1 px-4">
                                        <div>
                                            <div className="flex flex-col">
                                                <label className="text-sm text-[#747474]" htmlFor="">{translation?.data?.business?.choose?.country}</label>
                                                <select value={countryId} placeholder="{translation?.data?.business?.choose?.country}" onChange={(e) => setCountryId(e.target.value)} className="appearance-none py-1.5 pl-3 pr-9 border border-[#d9d9d9] rounded" name="country_id" id="">
                                                    <option value="" disabled>
                                                        {translation?.data?.business?.choose?.country}
                                                    </option>
                                                    {countries.data.map(item => (
                                                        <option key={item.id} value={item.id}>{item.title}</option>
                                                    ))}
                                                </select>
                                            </div>
                                            <div className="flex flex-col">
                                                <label className="text-sm text-[#747474]" htmlFor="">{translation?.data?.business?.choose?.city}</label>
                                                <select value={cityId} onChange={(e) => setCityId(e.target.value)} className="appearance-none py-1.5 pl-3 pr-9 border border-[#d9d9d9] rounded" name="city_id" id="">
                                                    <option value="" disabled>
                                                        {translation?.data?.business?.choose?.city}
                                                    </option>
                                                    {cities.map(item => (
                                                        <option key={item.id} value={item.id}>{item.title}</option>
                                                    ))}
                                                </select>
                                            </div>
                                            <div className="flex flex-col">
                                                <label className="text-sm text-[#747474]" htmlFor="">{translation?.data?.business?.choose?.district}</label>
                                                <select value={districtId} onChange={(e) => setDistrictId(e.target.value)} className="appearance-none py-1.5 pl-3 pr-9 border border-[#d9d9d9] rounded" name="district_id" id="">
                                                    <option value="" disabled>
                                                        {translation?.data?.business?.choose?.district}
                                                    </option>
                                                    {district.map(item => (
                                                        <option key={item.id} value={item.id}>{item.title}</option>
                                                    ))}
                                                </select>
                                            </div>
                                            <div className="flex flex-col">
                                                <label className="text-sm text-[#747474]" htmlFor="">{translation?.data?.business?.choose?.street}</label>
                                                <select value={streetId} onChange={(e) => setStreetId(e.target.value)} className="appearance-none py-1.5 pl-3 pr-9 border border-[#d9d9d9] rounded" name="street_id" id="">
                                                    <option value="" disabled>
                                                        {translation?.data?.business?.choose?.street}
                                                    </option>
                                                    {street.map(item => (
                                                        <option key={item.id} value={item.id}>{item.title}</option>
                                                    ))}
                                                </select>
                                            </div>
                                        </div>
                                    </li>
                                </ul>}
                            </div>
                        </div>
                        <div className="flex-1 max-w-full pr-2.5">
                            <label className="uppercase text-[13px] text-[#767676] font-semibold" htmlFor="">Arsa Tapu Türü</label>
                            <div className="flex justify-between cursor-pointer w-full">
                                <select name={findFilterParam("Arsa Tapu Türü")?.id ? `details[${findFilterParam("Arsa Tapu Türü").id}]` : undefined} value={landTitleTypeId} onChange={(e) => setLandTitleTypeId(e.target.value)} className="appearance-none text-base font-semibold w-full" id="">
                                    <option value="">Arsa Tapu Türü</option>
                                    {findFilterParam("Arsa Tapu Türü")?.options?.map(item => (
                                        <option key={item.id} value={item.id}>{item.title}</option>
                                    ))}
                                </select>
                            </div>
                        </div>
                        <div className="flex-1 max-w-full pr-2.5 border-r border-r-[#eeeeee] max-[992px]:border-r-0">
                            <label className="uppercase text-[13px] text-[#767676] font-semibold" htmlFor="">MetreKare</label>
                            <button type="button" className="flex justify-between cursor-pointer w-full">
                                <input name="min_area" value={minArea} onChange={(e) => setMinArea(e.target.value)} className="appearance-none text-sm flex-1 focus:outline-none" type="number" placeholder="min" />
                                <input name="max_area" value={maxArea} onChange={(e) => setMaxArea(e.target.value)} className="appearance-none text-sm flex-1 focus:outline-none" type="number" placeholder="max" />
                            </button>
                        </div>
                        <div>
                            <button className="bg-[#27C5D2] max-[992px]:w-full max-[992px]:rounded-lg text-white h-full py-2 px-5 rounded-r-lg font-semibold text-sm cursor-pointer hover:bg-[#026872] transition-colors duration-300 ease-in-out">{translation?.data?.business?.filter_apply}</button>
                        </div>
                    </form>
                )}
                {type === 10 && (
                    <form action={"/properties"} method="GET" className={`flex gap-2.5 ${searchParams?.toString() ? "bg-[#f8f8f8]" : ""} max-[992px]:flex-col p-3.75`}>
                        <input type="hidden" name="type_id" value={type} />
                        <div className="flex-1 max-w-full pr-2.5 border-r border-r-[#eeeeee] max-[992px]:border-r-0">
                            <label className="uppercase text-[13px] text-[#767676] font-semibold" htmlFor="">{translation?.data?.business?.sell_price}</label>
                            <div className="relative">
                                <button type="button" onClick={() => setPriceFilter(prev => !prev)} className="flex justify-between cursor-pointer w-full">
                                    <p className="text-base font-semibold">{(maxPrice || minPrice || currencieId) ? `${minPrice} - ${maxPrice} ${currencieId ? currencies?.find(item => item.id === Number(currencieId))?.code : ""}` : "-"}</p>
                                    <img className="w-4 h-4" src={downArrow} alt="" />
                                </button>
                                {priceFilter && <ul className="absolute z-30 w-full p-2.5 bg-white">
                                    <li>
                                        <div className="border border-[#D9D9D9] rounded-lg p-1 mb-2.5">
                                            <div className="bg-[#d9d9d9] text-[#474747] text-center py-1.5 px-2.5 rounded-lg">{translation?.data?.business?.sell_price}</div>
                                        </div>
                                        <div>
                                            <div>
                                                <input name="min_price" value={minPrice} onChange={(e) => setMinPrice(e.target.value)} className="border border-[#d9d9d9] py-1.5 px-3 w-full rounded-lg focus:outline-none" type="text" placeholder={translation?.data?.business?.min} />
                                            </div>
                                            <div>
                                                <input name="max_price" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} className="border border-[#d9d9d9] py-1.5 px-3 w-full rounded-lg focus:outline-none" type="text" placeholder={translation?.data?.business?.max} />
                                            </div>
                                            <div>
                                                <select name="currency_id" value={currencieId} onChange={(e) => setCurrenciId(e.target.value)} className="appearance-none py-2 pl-3 pr-9 w-full border border-[#d9d9d9] rounded-lg" id="">
                                                    {currencies.map(item => (
                                                        <option key={item.id} value={item.id}>{item.code}</option>
                                                    ))}
                                                </select>
                                            </div>
                                        </div>
                                    </li>
                                </ul>}
                            </div>
                        </div>
                        <div className="flex-1 max-w-full pr-2.5">
                            <label className="uppercase text-[13px] text-[#767676] font-semibold" htmlFor="">{translation?.data?.business?.location}</label>
                            <div className="relative">
                                <button type="button" onClick={() => setLocationFilter(prev => !prev)} className="flex justify-between cursor-pointer w-full">
                                    <p className="text-base text-start line-clamp-1 font-semibold">{(countryId || cityId || districtId || streetId) ? [
                                        countries?.data?.find(item => item.id === Number(countryId))?.title,
                                        cities?.find(item => item.id === Number(cityId))?.title,
                                        district?.find(item => item.id === Number(districtId))?.title,
                                        street?.find(item => item.id === Number(streetId))?.title,
                                    ].filter(Boolean).join(", ") : translation?.data?.business?.all}</p>
                                    <img className="w-4 h-4" src={downArrow} alt="" />
                                </button>
                                {locationFilter && <ul className="absolute z-30 w-full bg-white">
                                    <li className="py-1 px-4">
                                        <div>
                                            <div className="flex flex-col">
                                                <label className="text-sm text-[#747474]" htmlFor="">{translation?.data?.business?.choose?.country}</label>
                                                <select value={countryId} placeholder="{translation?.data?.business?.choose?.country}" onChange={(e) => setCountryId(e.target.value)} className="appearance-none py-1.5 pl-3 pr-9 border border-[#d9d9d9] rounded" name="country_id" id="">
                                                    <option value="" disabled>
                                                        {translation?.data?.business?.choose?.country}
                                                    </option>
                                                    {countries.data.map(item => (
                                                        <option key={item.id} value={item.id}>{item.title}</option>
                                                    ))}
                                                </select>
                                            </div>
                                            <div className="flex flex-col">
                                                <label className="text-sm text-[#747474]" htmlFor="">{translation?.data?.business?.choose?.city}</label>
                                                <select value={cityId} onChange={(e) => setCityId(e.target.value)} className="appearance-none py-1.5 pl-3 pr-9 border border-[#d9d9d9] rounded" name="city_id" id="">
                                                    <option value="" disabled>
                                                        {translation?.data?.business?.choose?.city}
                                                    </option>
                                                    {cities.map(item => (
                                                        <option key={item.id} value={item.id}>{item.title}</option>
                                                    ))}
                                                </select>
                                            </div>
                                            <div className="flex flex-col">
                                                <label className="text-sm text-[#747474]" htmlFor="">{translation?.data?.business?.choose?.district}</label>
                                                <select value={districtId} onChange={(e) => setDistrictId(e.target.value)} className="appearance-none py-1.5 pl-3 pr-9 border border-[#d9d9d9] rounded" name="district_id" id="">
                                                    <option value="" disabled>
                                                        {translation?.data?.business?.choose?.district}
                                                    </option>
                                                    {district.map(item => (
                                                        <option key={item.id} value={item.id}>{item.title}</option>
                                                    ))}
                                                </select>
                                            </div>
                                            <div className="flex flex-col">
                                                <label className="text-sm text-[#747474]" htmlFor="">{translation?.data?.business?.choose?.street}</label>
                                                <select value={streetId} onChange={(e) => setStreetId(e.target.value)} className="appearance-none py-1.5 pl-3 pr-9 border border-[#d9d9d9] rounded" name="street_id" id="">
                                                    <option value="" disabled>
                                                        {translation?.data?.business?.choose?.street}
                                                    </option>
                                                    {street.map(item => (
                                                        <option key={item.id} value={item.id}>{item.title}</option>
                                                    ))}
                                                </select>
                                            </div>
                                        </div>
                                    </li>
                                </ul>}
                            </div>
                        </div>
                        <div className="flex-1 max-w-full pr-2.5 border-r border-r-[#eeeeee] max-[992px]:border-r-0">
                            <label className="uppercase text-[13px] text-[#767676] font-semibold" htmlFor="">MetreKare</label>
                            <button type="button" className="flex justify-between cursor-pointer w-full">
                                <input name="min_area" value={minArea} onChange={(e) => setMinArea(e.target.value)} className="appearance-none text-sm flex-1 focus:outline-none" type="number" placeholder="min" />
                                <input name="max_area" value={maxArea} onChange={(e) => setMaxArea(e.target.value)} className="appearance-none text-sm flex-1 focus:outline-none" type="number" placeholder="max" />
                            </button>
                        </div>
                        <div className="flex-1 max-w-full pr-2.5">
                            <label className="uppercase text-[13px] text-[#767676] font-semibold" htmlFor="">Tarla Tapu Türü</label>
                            <select name={findFilterParam("Tarla Tapu Türü")?.id ? `details[${findFilterParam("Tarla Tapu Türü").id}]` : undefined} value={fieldTitleTypeId} onChange={(e) => setFieldTitleTypeId(e.target.value)} className="appearance-none text-base font-semibold w-full" id="">
                                <option value="">Tarla Tapu Türü</option>
                                {findFilterParam("Tarla Tapu Türü")?.options?.map(item => (
                                    <option key={item.id} value={item.id}>{item.title}</option>
                                ))}
                            </select>
                        </div>
                        <div className="max-[992px]:w-full">
                            <button className="bg-[#27C5D2] max-[992px]:w-full max-[992px]:rounded-lg text-white h-full py-2 px-5 rounded-r-lg font-semibold text-sm cursor-pointer hover:bg-[#026872] transition-colors duration-300 ease-in-out">{translation?.data?.business?.filter_apply}</button>
                        </div>
                    </form>
                )}
            </div>
        </>
    )
}