import turkey from "../assets/turkey.svg"
import en from "../assets/en.svg"
import ru from "../assets/ru.svg"
import downArrow from "../assets/down-arrow.png"
import { useEffect, useState } from "react"
import { getAllLanguages } from "../services/filterApi"
import { useAppContext } from "../context/AppContext"

export function LanguageSelect() {
    const { setLocale, locale } = useAppContext();

    const [languageShown, setLanguageShown] = useState(false);

    const [languages, setLanguages] = useState([]);

    useEffect(() => {
        getAllLanguages().then(setLanguages)
    }, [])

    const currentLanguage = languages?.find(item => item.code === locale);

    function handleSelectLanguage(item) {
        setLocale(item.code);

        const stored = JSON.parse(localStorage.getItem("user") || "null");
        if (stored?.data) {
            stored.data.locale = { key: item.code, title: item.native };
            localStorage.setItem("user", JSON.stringify(stored));
        }
    }

    return (
        <div onMouseLeave={() => setLanguageShown(false)} onMouseEnter={() => setLanguageShown(true)} className="rounded-[5px] relative hover:bg-[#B7B9BF] max-w-fit bg-white hover:text-white text-[#202529] transition-colors duration-300 ease-in-out">
            <div className="cursor-pointer flex items-center justify-start gap-2.5 h-12.5 px-5">
                <img className="w-5 h-5 object-fill rounded-[5px]" src={locale === "en" ? en : locale === "ru" ? ru : turkey} alt="" />
                <p className="font-semibold max-[1400px]:hidden">{currentLanguage?.native}</p>
                <img className="w-4 h-4" src={downArrow} alt="" />
            </div>
            {languageShown && <ul className="bg-white z-50 shadow-[0_0_30px_rgba(0,0,0,0.1)] rounded-[10px] p-5 w-40 min-w-full absolute">
                {languages?.map((item , index) => (
                    <li key={item.code} onClick={() => handleSelectLanguage(item)} className={`text-[#212529] ${index !== languages.length - 1 ? "border-b border-b-[#e5e5ea]" : "" } flex items-center gap-2.5 py-2 hover:text-[#27C5D2] transition-colors duration-300 ease-in-out cursor-pointer`}>
                        <img className="w-5 h-5 object-fill rounded-[5px]" src={item.code === "tr" ? turkey : item.code === "en" ? en : ru} alt="" />
                        <p className="font-semibold text-sm">{item?.native}</p>
                    </li>
                ))}
            </ul>}
        </div>
    )
}