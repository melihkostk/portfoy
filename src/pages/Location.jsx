import { Header } from "../components/Header"
import { CompanyHeader } from "../components/CompanyHeader"
import { LocationCard } from "../components/LocationCard"
import { AppLinks } from "../components/AppLinks"
import { Footer } from "../components/Footer"
import { useEffect } from "react"
import { useState } from "react"
import { addLocation, deleteAddress, getLocation, updateLocation, getCompanyProfile } from "../services/myCompanyApi"
import { ClipLoader } from "react-spinners"
import close from "../assets/blue-close.png"
import { getAllCities, getAllCountries, getAllDistricts, getAllStreets } from "../services/filterApi"
import { useAppContext } from "../context/AppContext"
import { Link } from "react-router-dom"

export function Location() {

    const { translation, translationLoaded } = useAppContext();

    const [location, setLocation] = useState([])
    const [loaded, setLoaded] = useState(false)
    const [locationMenu, setLocationMenu] = useState(false)

    useEffect(() => {
        getLocation().then(setLocation).catch((error) => console.log(error)).finally(() => setLoaded(true))
    }, [])

    const [info, setInfo] = useState([])

    useEffect(() => {
        getCompanyProfile().then(setInfo)
    }, [])

    const [countries, setCountries] = useState([])
    const [countryId, setCountryId] = useState("");

    const [cities, setCities] = useState([])
    const [cityId, setCityId] = useState("");

    const [district, setDistrict] = useState([]);
    const [districtId, setDistrictId] = useState("");

    const [street, setStreet] = useState([]);
    const [streetId, setStreetId] = useState("");

    const [address, setAddress] = useState("")


    useEffect(() => {
        getAllCountries().then(setCountries).catch((error) => console.log(error))
    }, [])

    useEffect(() => {
        if (!countryId) return;
        getAllCities(countryId).then(setCities).catch((error) => console.log(error));
    }, [countryId]);

    useEffect(() => {
        if (!cityId) return;
        getAllDistricts(cityId).then(setDistrict).catch((error) => console.log(error));
    }, [cityId])

    useEffect(() => {
        if (!districtId) return;
        getAllStreets(districtId).then(setStreet).catch((error) => console.log(error))
    }, [districtId])

    function handleAddLocation(e) {
        e.preventDefault()
        setLoaded(false)
        addLocation(countryId, cityId, districtId, streetId, address).then((data => {
            if (data.status === "error") {
                return
            }
            getLocation().then(setLocation).catch((error) => console.log(error)).finally(() => setLoaded(true))
            setLocationMenu(false)
        })).catch((error) => console.log(error))
    }

    function handleDeleteLocation(id) {
        deleteAddress(id).then(data => {
            if (data.status === "error") {
                return
            }
            setLoaded(false)
            getLocation().then(setLocation).catch((error) => console.log(error)).finally(() => setLoaded(true))
        }).catch((error) => console.log(error))
    }

    const [updateMapShown, setUpdateMapShown] = useState(false)

    const [editShown, setEditShown] = useState(false)
    const [editId, setEditId] = useState(null)
    const [editCountryId, setEditCountryId] = useState("")
    const [editCityId, setEditCityId] = useState("")
    const [editDistrictId, setEditDistrictId] = useState("")
    const [editStreetId, setEditStreetId] = useState("")
    const [editAddress, setEditAddress] = useState("")

    const [editCities, setEditCities] = useState([])
    const [editDistrict, setEditDistrict] = useState([])
    const [editStreet, setEditStreet] = useState([])

    useEffect(() => {
        if (!editCountryId) {
            return;
        }
        getAllCities(editCountryId).then(setEditCities).catch((error) => console.log(error));
    }, [editCountryId]);

    useEffect(() => {
        if (!editCityId) return;
        getAllDistricts(editCityId).then(setEditDistrict).catch((error) => console.log(error));
    }, [editCityId])

    useEffect(() => {
        if (!editDistrictId) return;
        getAllStreets(editDistrictId).then(setEditStreet).catch((error) => console.log(error));
    }, [editDistrictId])

    function handleEditClick(item) {
        setEditId(item.id)
        setEditCountryId(item.country.id)
        setEditCityId(item.city.id)
        setEditDistrictId(item.district.id)
        setEditStreetId(item.street.id)
        setEditAddress(item.address)
        setEditShown(true)
    }

    function handleEditLocation(e) {
        e.preventDefault()
        updateLocation(editId, editCountryId, editCityId, editDistrictId, editAddress, editStreetId).then((data) => {
            if (data.status === "error") {
                return
            }
            getLocation().then(setLocation)
            setEditShown(false)
        }).catch((error) => console.log(error))
    }

    return (
        <div className='flex flex-col items-center font-sf'>
            {(locationMenu || updateMapShown || editShown) && <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"></div>}
            {(!loaded || !translationLoaded) && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/50 backdrop-blur-sm">
                    <ClipLoader
                        size={150}
                        color="#27c5d2"
                        aria-label="Loading Spinner"
                    />
                </div>
            )}
            {updateMapShown && <div className="fixed top-1/2 left-1/2 overflow-y-auto flex max-[992px]:w-full flex-col items-start justify-start -translate-x-1/2 -translate-y-1/2 h-[85%] w-1/2 bg-white border border-[#eee] rounded-lg z-50">
                <div className="flex items-center justify-between w-full p-4 border-b border-b-[#dee2e6]">
                    <h2 className="text-xl font-semibold text-[#212529]">{translation?.data?.business?.edit_map_location}</h2>
                    <img onClick={() => setUpdateMapShown(false)} className="cursor-pointer w-5 h-5" src={close} alt="" />
                </div>
                <div className="w-full h-full p-4">
                    <input className="w-full py-1.5 px-3 border mb-2 border-[#D9D9D9] rounded-lg focus:outline-none" type="text" id="location" name="location" />
                    <div className="w-full h-[80%]">
                        <iframe
                            src={`https://www.google.com/maps?q=${location?.data?.locations?.[0]?.map?.latitude},${location?.data?.locations?.[0]?.map?.longitude}&z=15&output=embed`}
                            className="w-full h-full border-0 rounded-lg"
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="strict-origin-when-cross-origin"
                            title="Google Maps"
                        />
                    </div>
                    <div className="justify-self-end mt-4">
                        <button className="bg-[#27c5d2] hover:bg-[#026872] transition-colors duration-300 ease-in-out cursor-pointer text-white font-semibold text-sm py-2 px-5 rounded-lg">{translation?.data?.business?.save}</button>
                    </div>
                </div>
            </div>}
            <Header />
            <div className="w-full bg-[#f8f8f8] flex justify-center py-2.5">
                <div className="w-full max-w-[90%] flex items-center gap-2">
                    <Link to={"/"} className="text-sm text-[#636363] font-medium hover:text-black transition-colors duration-300 ease-in-out">{translation?.data?.business?.home}</Link>
                    <p className="text-sm text-[#636363] font-medium">{">"}</p>
                    <Link to={"/company"} className="text-sm text-[#636363] font-medium hover:text-black transition-colors duration-300 ease-in-out">{translation?.data?.business?.my_portfolio}</Link>
                    <p className="text-sm text-[#636363] font-medium">{">"}</p>
                    <Link className="text-sm text-[#9A9898] font-semibold">{translation?.data?.business?.company_contacts}</Link>
                </div>
            </div>
            <CompanyHeader
                page="location"
                name={info?.data?.name}
                code={info?.data?.code}
                created_at={info?.data?.created_at}
                type={info?.data?.type}
                logo={info?.data?.logo}
                email={info?.data?.profile.email}
                phoneNumber={info?.data?.profile?.phone.number}
                phoneCode={info?.data?.profile?.phone.code}
                setLoaded={setLoaded}
                loaded={loaded}
            />
            <div className="w-full max-w-[90%] mt-12.5">
                <div className="flex justify-between items-center max-[992px]:flex-col max-[992px]:items-start">
                    <h2 className="text-[#212529] font-semibold text-[32px]">{translation?.data?.business?.company_contacts}</h2>
                    <div onClick={() => setLocationMenu(true)} className="text-[#4b4b4b] bg-[#f1f1f1] text-sm py-2 px-5 font-semibold rounded-lg hover:bg-[#c3c3c3] transition-colors duration-300 ease-in-out cursor-pointer">{translation?.data?.business?.create_address}</div>
                </div>
            </div>
            <div className="w-full max-w-[90%] mt-12.5">
                <div className="flex max-[992px]:flex-col items-start w-full justify-between">
                    <div className="w-1/2 max-[992px]:w-full sticky top-3 max-[992px]:static">
                        {location?.data?.locations.map(item => (
                            <LocationCard
                                id={item.id}
                                key={item.id}
                                address={item.address}
                                country={item.country.title}
                                city={item.city.title}
                                district={item.district.title}
                                location={location}
                                handleDeleteLocation={handleDeleteLocation}
                                setUpdateMapShown={setUpdateMapShown}
                                onEditClick={() => handleEditClick(item)}
                            />
                        ))}
                    </div>
                    <div className="w-1/2 max-[992px]:w-full">
                        <iframe
                            src={`https://www.google.com/maps?q=${location?.data?.locations?.[0]?.map?.latitude},${location?.data?.locations?.[0]?.map?.longitude}&z=15&output=embed`}
                            className="w-full h-[calc(100vh-100px)] border-0 rounded-lg"
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="strict-origin-when-cross-origin"
                            title="Google Maps"
                        />
                    </div>
                </div>
            </div>
            {locationMenu && <div className="fixed top-1/2 left-1/2 flex max-[992px]:w-full flex-col items-start justify-start -translate-x-1/2 -translate-y-1/2  w-[35%] bg-white border border-[#eee] rounded-lg z-50">
                <div className="p-4 flex justify-between w-full items-center border-b border-[#dee2e6]">
                    <h2 className="text-xl text-[#212529] font-semibold">{translation?.data?.business?.create_address}</h2>
                    <img onClick={() => setLocationMenu(false)} className="w-6 h-6 cursor-pointer" src={close} alt="" />
                </div>
                <div className="w-full p-4">
                    <form onSubmit={handleAddLocation} className="w-full">
                        <div className="flex flex-col w-full mb-2">
                            <label className="text-[#212529] font-medium" htmlFor="country">{translation?.data?.business?.choose?.country}</label>
                            <select onChange={(e) => setCountryId(e.target.value)} className="appearance-none border text-[#212529] font-medium py-1.5 px-3 rounded-lg border-[#d9d9d9]" name="country" id="country">
                                <option value="">{translation?.data?.business?.choose?.country}</option>
                                {countries.data.map(item => (
                                    <option value={item.id} key={item.title}>{item.title}</option>
                                ))}
                            </select>
                        </div>
                        <div className="flex flex-col w-full mb-2">
                            <label className="text-[#212529] font-medium" htmlFor="city">{translation?.data?.business?.choose?.city}</label>
                            <select onChange={(e) => setCityId(e.target.value)} className="appearance-none border text-[#212529] font-medium py-1.5 px-3 rounded-lg border-[#d9d9d9]" name="city" id="city">
                                <option value="">{translation?.data?.business?.choose?.city}</option>
                                {cities?.map(item => (
                                    <option value={item.id} key={item.title}>{item.title}</option>
                                ))}
                            </select>
                        </div>
                        <div className="flex flex-col w-full mb-2">
                            <label className="text-[#212529] font-medium" htmlFor="district">{translation?.data?.business?.choose?.district}</label>
                            <select onChange={(e) => setDistrictId(e.target.value)} className="appearance-none border text-[#212529] font-medium py-1.5 px-3 rounded-lg border-[#d9d9d9]" name="district" id="district">
                                <option value="">{translation?.data?.business?.choose?.district}</option>
                                {district?.map(item => (
                                    <option value={item.id} key={item.title}>{item.title}</option>
                                ))}
                            </select>
                        </div>
                        <div className="flex flex-col w-full mb-2">
                            <label className="text-[#212529] font-medium" htmlFor="street">{translation?.data?.business?.choose?.street}</label>
                            <select onChange={(e) => setStreetId(e.target.value)} className="appearance-none border text-[#212529] font-medium py-1.5 px-3 rounded-lg border-[#d9d9d9]" name="street" id="street">
                                <option value="">{translation?.data?.business?.choose?.street}</option>
                                {street?.map(item => (
                                    <option value={item.id} key={item.title}>{item.title}</option>
                                ))}
                            </select>
                        </div>
                        <div className="flex flex-col w-full mb-2">
                            <label className="text-[#212529] font-medium" htmlFor="adres">{translation?.data?.business?.address}</label>
                            <input value={address} onChange={(e) => setAddress(e.target.value)} className="border text-[#212529] font-medium py-1.5 px-3 rounded-lg border-[#d9d9d9] focus:outline-none" type="text" placeholder="Adres" name="adres" id="adres" required />
                        </div>
                        <div className="flex justify-end mt-4">
                            <button className="text-sm text-white cursor-pointer bg-[#27c5d2] py-2 px-5 rounded-lg font-semibold hover:bg-[#026872] transition-colors duration-300 ease-in-out" type="submit">{translation?.data?.business?.save}</button>
                        </div>
                    </form>
                </div>
            </div>}
            {editShown && <div className="fixed top-1/2 left-1/2 flex max-[992px]:w-full flex-col items-start justify-start -translate-x-1/2 -translate-y-1/2  w-[35%] bg-white border border-[#eee] rounded-lg z-50">
                <div className="p-4 flex justify-between w-full items-center border-b border-[#dee2e6]">
                    <h2 className="text-xl text-[#212529] font-semibold">{translation?.data?.business?.edit_address}</h2>
                    <img onClick={() => setEditShown(false)} className="w-6 h-6 cursor-pointer" src={close} alt="" />
                </div>
                <div className="w-full p-4">
                    <form onSubmit={handleEditLocation} className="w-full">
                        <div className="flex flex-col w-full mb-2">
                            <label className="text-[#212529] font-medium" htmlFor="editCountry">{translation?.data?.business?.choose?.country}</label>
                            <select required value={editCountryId} onChange={(e) => setEditCountryId(e.target.value)} className="appearance-none border text-[#212529] font-medium py-1.5 px-3 rounded-lg border-[#d9d9d9]" name="country" id="editCountry">
                                {countries.data.map(item => (
                                    <option value={item.id} key={item.title}>{item.title}</option>
                                ))}
                            </select>
                        </div>
                        <div className="flex flex-col w-full mb-2">
                            <label className="text-[#212529] font-medium" required htmlFor="editCity">{translation?.data?.business?.choose?.city}</label>
                            <select value={editCityId} onChange={(e) => setEditCityId(e.target.value)} className="appearance-none border text-[#212529] font-medium py-1.5 px-3 rounded-lg border-[#d9d9d9]" name="city" id="editCity">
                                {editCities?.map(item => (
                                    <option value={item.id} key={item.title}>{item.title}</option>
                                ))}
                            </select>
                        </div>
                        <div className="flex flex-col w-full mb-2">
                            <label className="text-[#212529] font-medium" htmlFor="editDistrict">{translation?.data?.business?.choose?.district}</label>
                            <select required value={editDistrictId} onChange={(e) => setEditDistrictId(e.target.value)} className="appearance-none border text-[#212529] font-medium py-1.5 px-3 rounded-lg border-[#d9d9d9]" name="district" id="editDistrict">
                                {editDistrict?.map(item => (
                                    <option value={item.id} key={item.title}>{item.title}</option>
                                ))}
                            </select>
                        </div>
                        <div className="flex flex-col w-full mb-2">
                            <label className="text-[#212529] font-medium" htmlFor="editStreet">{translation?.data?.business?.choose?.street}</label>
                            <select required value={editStreetId} onChange={(e) => setEditStreetId(e.target.value)} className="appearance-none border text-[#212529] font-medium py-1.5 px-3 rounded-lg border-[#d9d9d9]" name="street" id="editStreet">
                                {editStreet?.map(item => (
                                    <option value={item.id} key={item.title}>{item.title}</option>
                                ))}
                            </select>
                        </div>
                        <div className="flex flex-col w-full mb-2">
                            <label className="text-[#212529] font-medium" htmlFor="editAdres">{translation?.data?.business?.address}</label>
                            <input required value={editAddress} onChange={(e) => setEditAddress(e.target.value)} className="border text-[#212529] font-medium py-1.5 px-3 rounded-lg border-[#d9d9d9] focus:outline-none" type="text" placeholder="Adres" name="adres" id="editAdres" />
                        </div>
                        <div className="flex justify-end mt-4">
                            <button className="text-sm text-white cursor-pointer bg-[#27c5d2] py-2 px-5 rounded-lg font-semibold hover:bg-[#026872] transition-colors duration-300 ease-in-out" type="submit">{translation?.data?.business?.save}</button>
                        </div>
                    </form>
                </div>
            </div>}
            <div className='w-full mt-40 mb-30 max-[992px]:my-7.5'>
                <AppLinks />
            </div>
            <div className='w-full'>
                <Footer />
            </div>
        </div>
    )
}