import { Header } from "../components/Header"
import { Sidebar } from "../components/Sidebar"
import { Footer } from "../components/Footer"
import { AppLinks } from "../components/AppLinks"
import { CompanyFilter } from "../components/CompanyFilter"
import { PropertiesCard } from "../components/PropertiesCard"
import { getWishlist } from "../services/profileApi"
import { useEffect, useState } from "react"
import { ClipLoader } from "react-spinners"
import { getAllPropertiesType, getSortingOptions, toggleWishlist } from "../services/propertiesApi"
import close from "../assets/close.png"
import { getCompanyTypes } from "../services/companiesApi"
import { getAllCities, getAllCountries, getAllDistricts } from "../services/filterApi"
import { Pagination } from "../components/Pagination"
import { getCompanyInfo } from "../services/myCompanyApi"
import { useAppContext } from "../context/AppContext"
import { Link } from "react-router-dom"

export function Wishlist() {

    const { locale, translation, translationLoaded } = useAppContext();

    const [page, setPage] = useState(1)

    const [wishlist, setWishlist] = useState([]);
    const [loaded, setLoaded] = useState(false)

    const [sort, setSort] = useState([]);

    useEffect(() => {
        getSortingOptions().then(setSort).catch((error) => console.log(error))
    }, [])

    const [selectedSort, setSelectedSort] = useState("");

    const [type, setType] = useState([]);
    const [selectedType, setSelectedType] = useState("");

    useEffect(() => {
        getCompanyTypes(locale).then(setType).catch((error) => console.log(error))
    }, [locale])

    const [countries, setCountries] = useState([]);
    const [selectedCountry, setSelectedCountry] = useState("")

    useEffect(() => {
        getAllCountries().then(setCountries).catch((error) => console.log(error))
    }, [])

    const [cities, setCities] = useState([]);
    const [selectedCity, setSelectedCity] = useState("");

    useEffect(() => {
        if (!selectedCountry) {
            return;
        }
        getAllCities(selectedCountry).then(setCities).catch((error) => console.log(error))
    }, [selectedCountry])

    const [district, setDistrict] = useState([]);
    const [selectedDistrict, setSelectedDistrict] = useState("")

    useEffect(() => {
        if (!selectedCity) {
            return
        }
        getAllDistricts(selectedCity).then(setDistrict).catch((error) => console.log(error))

    }, [selectedCity])

    useEffect(() => {
        setLoaded(false)
        getWishlist(selectedSort, selectedType, selectedCountry, selectedCity, selectedDistrict, page).then(setWishlist).catch((error) => console.log(error)).finally(() => setLoaded(true))
    }, [selectedSort , selectedType, selectedCountry, selectedCity, selectedDistrict, page])

    const [propertyType, setPropertyType] = useState([]);
    const [selectedPropertyType, setSelectedPropertyType] = useState("");

    useEffect(() => {
        getAllPropertiesType().then(setPropertyType).catch((error) => console.log(error))
    }, [])

    const [toogleMessageShown, setToogleMessageShown] = useState(false)
    const [toogleMessage, setToogleMessage] = useState("")

    function handleToggleWishlist(id) {
        toggleWishlist(id).then(data => {
            if (data.status === "error") {
                return
            }
            setLoaded(false)
            getWishlist(selectedSort, selectedType, selectedCountry, selectedCity, selectedDistrict).then(setWishlist).finally(() => { setLoaded(true); setToogleMessage(data.message); setToogleMessageShown(true) })
        }).catch((error) => console.log(error))
    }

    function handleFilterWishlist(selectedPropertyType, country, city, district) {
        setLoaded(false)
        getWishlist(selectedSort, selectedPropertyType, country, city, district).then(setWishlist)
        .catch((error) => console.log(error))
        .finally(() => setLoaded(true))
    }

    const [info, setInfo] = useState([]);

    useEffect(() => {
        getCompanyInfo().then(setInfo).catch((error) => console.log(error)).finally(() => setLoaded(true))
    }, [])

    const [user, setUser] = useState([]);

    useEffect(() => {
        const userInfo = localStorage.getItem("user");
        if (userInfo) {
            const parsedUser = JSON.parse(userInfo);
            setUser(parsedUser);
        }
    }, [])

    return (
        <div className='flex flex-col items-center font-sf'>
            {(!loaded || !translationLoaded) && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/50 backdrop-blur-sm">
                    <ClipLoader
                        size={150}
                        color="#27c5d2"
                        aria-label="Loading Spinner"
                    />
                </div>
            )}
            <Header />
            <div className="w-full bg-[#f8f8f8] flex justify-center py-2.5 mb-7.5">
                <div className="w-full max-w-[90%] flex items-center gap-2">
                    <Link to={"/"} className="text-sm text-[#636363] font-medium hover:text-black transition-colors duration-300 ease-in-out">{translation?.data?.business?.home}</Link>
                    <p className="text-sm text-[#636363] font-medium">{">"}</p>
                    <Link to={"/profile"} className="text-sm text-[#636363] font-medium hover:text-black transition-colors duration-300 ease-in-out">{translation?.data?.business?.my_account}</Link>
                    <p className="text-sm text-[#636363] font-medium">{">"}</p>
                    <Link className="text-[#9a9898] text-sm font-semibold">{translation?.data?.business?.my_wishlist}</Link>
                </div>
            </div>
            {toogleMessageShown && <div className="fixed right-4 rounded-lg font-semibold z-50 flex items-center gap-2 top-4 bg-[linear-gradient(to_right,rgb(0,176,155),rgb(150,201,61))] p-3 text-white">
                <p>{toogleMessage}</p>
                <img onClick={() => setToogleMessageShown(false)} className="w-4 h-4 cursor-pointer" src={close} alt="" />
            </div>}
            <div className="w-full max-w-[90%]">
                <div className="flex items-start max-[992px]:flex-col-reverse max-[992px]:gap-5">
                    <div className="w-[22%] max-[992px]:w-full sticky top-0">
                        <Sidebar page="wishlist" user={user} info={info} />
                    </div>
                    <div className="w-[78%] max-[992px]:w-full pl-7.5 max-[992px]:pl-0">
                        <div className="flex justify-between items-center mb-5 flex-wrap">
                            <h2 className="text-[32px] text-[#212529] font-semibold mb-2">{translation?.data?.business?.my_wishlist}</h2>
                            <select value={selectedSort} onChange={(e) => setSelectedSort(e.target.value)} className="appearance-none border border-[#D9D9D9] rounded-lg py-1.5 px-3 text-[#212529]" name="" id="">
                                {sort?.map(item => (
                                    <option className="hover:bg-[#27c5d2]" key={item.key} value={item.key}>{item.title}</option>
                                ))}
                            </select>
                        </div>
                        <div>
                            <CompanyFilter
                                page="wishlist"
                                type={type}
                                countries={countries}
                                selectedCountry={selectedCountry}
                                setSelectedCountry={setSelectedCountry}
                                getAllCities={getAllCities}
                                cities={cities}
                                selectedCity={selectedCity}
                                setSelectedCity={setSelectedCity}
                                district={district}
                                selectedDistrict={selectedDistrict}
                                setSelectedDistrict={setSelectedDistrict}
                                selectedType={selectedType}
                                setSelectedType={setSelectedType}
                                filterCompany={handleFilterWishlist}
                                propertyType={propertyType}
                                selectedPropertyType={selectedPropertyType}
                                setSelectedPropertyType={setSelectedPropertyType}
                            />
                        </div>
                        <div className="flex flex-wrap justify-between -mx-3.75 mt-7.5">
                            {wishlist?.data?.length > 0 ?
                                wishlist?.data?.map(item => (
                                    <PropertiesCard
                                        key={item.id}
                                        page="wishlist"
                                        id={item.id}
                                        title={item.title}
                                        cover={item.cover}
                                        price={item.price.formatted}
                                        company={item.company.title}
                                        type={item.type.title}
                                        city={item.city.title}
                                        district={item.district.title}
                                        propertyType={item?.property_type}
                                        handleToggleWishlist={handleToggleWishlist}
                                    />
                                )) : (
                                    <div className="text-[#636464] bg-[#fafafa] rounded-lg p-3.75 m-3.75 w-full max-h-fit">{translation?.data?.business?.no_records_for_properties}</div>
                                )
                            }
                        </div>
                    </div>
                </div>
            </div>
            <div className="w-full max-w-[90%]">
                <div className="flex items-center justify-between mt-5 w-full max-[992px]:flex-col max-[992px]:items-center">
                    <p className="text-[#6C757D] max-[992px]:mb-4 max-[992px]:mt-4">
                        {wishlist?.pagination?.pagination_text}
                    </p>
                    <Pagination
                        pagination={wishlist?.pagination}
                        onPageChange={setPage}
                    />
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