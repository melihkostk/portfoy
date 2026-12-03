import { Header } from "../components/Header"
import { CompanyHeader } from "../components/CompanyHeader"
import { TeamCard } from "../components/TeamCard"
import { UserInvite } from "../components/UserInvite"
import { AppLinks } from "../components/AppLinks"
import { Footer } from "../components/Footer"
import { useEffect, useState } from "react"
import { getTeam, getAllInvitations, removeInvite, getAllRoles, addInvite, toogleStatus, updateTeamMember, updateInvite, getCompanyProfile, getPermissions, updatePermissions } from "../services/myCompanyApi"
import { ClipLoader } from "react-spinners"
import mark from "../assets/mark.png"
import close from "../assets/blue-close.png"
import { useAppContext } from "../context/AppContext"
import { Link } from "react-router-dom"
import question from "../assets/question-mark.png"
import { AuthTable } from "../components/AuthTable"
import whiteClose from "../assets/close.png"

export function Team() {

    const { locale, translation, translationLoaded } = useAppContext();

    const [team, setTeam] = useState([]);
    const [loaded, setLoaded] = useState(false)

    const [error, setError] = useState("")
    const [errorPopUp, setErrorPopUp] = useState(false)
    const [successPopUp, setSuccessPopUp] = useState(false)

    const [addShown, setAddShown] = useState(false);

    useEffect(() => {
        getTeam().then(setTeam).catch((error) => console.log(error)).finally(() => setLoaded(true))
    }, []);

    const [invitations, setInvitations] = useState([]);

    useEffect(() => {
        getAllInvitations().then(setInvitations).catch((error) => console.log(error))
    }, [])

    const [roles, setRoles] = useState([]);

    useEffect(() => {
        getAllRoles(locale).then(setRoles).catch((error) => console.log(error))
    }, [locale])

    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [number, setNumber] = useState("")
    const [role, setRole] = useState("")
    const [code, setCode] = useState("")

    function handleDelete(id) {
        setLoaded(false)
        removeInvite(id).then((data) => {
            if (data.status === "error") {
                setErrorPopUp(true)
                setError(data.message)
                return
            }
            getAllInvitations().then(setInvitations)
            setSuccessPopUp(true)
            setError(data.message)
        }).catch((error) => console.log(error)).finally(() => setLoaded(true))
    }

    function handleAdd(e) {
        e.preventDefault()
        addInvite(name, email, role, locale, number, code).then((data) => {
            if (data.status === "error") {
                setAddShown(false)
                setErrorPopUp(true)
                setError(data.message)
            }
            getAllInvitations().then(setInvitations)
            setSuccessPopUp(true)
            setAddShown(false)
            setError(data.message)
        }).catch((error) => console.log(error))
    }

    function handleToggleStatus(id) {
        setLoaded(false)
        toogleStatus(id)
        getTeam().then(setTeam).catch((error) => console.log(error)).finally(() => setLoaded(true))
    }

    const [inviteEditShown, setInviteEditShown] = useState(false)

    const [inviteEditId, setInviteEditId] = useState(null)
    const [inviteEditName, setInviteEditName] = useState("")
    const [inviteEditEmail, setInviteEditEmail] = useState("")
    const [inviteEditNumber, setInviteEditNumber] = useState("")
    const [inviteEditRole, setInviteEditRole] = useState("")
    const [inviteEditCode, setInviteEditCode] = useState("")

    function handleInviteEditClick(item) {
        setInviteEditId(item.id)
        setInviteEditName(item.name)
        setInviteEditEmail(item.email)
        setInviteEditNumber(item.phone?.number)
        setInviteEditCode(item.phone?.code)
        setInviteEditRole(item.role?.key)
        setInviteEditShown(true)
    }

    function handleUpdateInvite(e) {
        e.preventDefault()
        updateInvite(inviteEditId, inviteEditName, inviteEditEmail, inviteEditRole, locale, inviteEditNumber, inviteEditCode).then((data) => {
            if (data.status === "error") {
                setInviteEditShown(false)
                setErrorPopUp(true)
                setError(data.message)
                return
            }
            getAllInvitations().then(setInvitations)
            setSuccessPopUp(true)
            setInviteEditShown(false)
            setError(data.message)
        }).catch((error) => console.log(error))
    }

    const [editShown, setEditShown] = useState(false)

    const [editId, setEditId] = useState(null)
    const [editName, setEditName] = useState("")
    const [editEmail, setEditEmail] = useState("")
    const [editNumber, setEditNumber] = useState("")
    const [editRole, setEditRole] = useState("")
    const [editCode, setEditCode] = useState("")

    function handleEditClick(item) {
        setEditId(item.id)
        setEditName(item.name)
        setEditEmail(item.contacts.email)
        setEditNumber(item.contacts.phone.number)
        setEditCode(item.contacts.phone.code)
        setEditRole(item.roles[0].key)
        setEditShown(true)
    }

    function handleEdit(e) {
        setLoaded(false)
        e.preventDefault()
        updateTeamMember(editId, editName, editEmail, editRole, locale, editNumber, editCode).then((data) => {
            if (data.status === "error") {
                setEditShown(false)
                setErrorPopUp(true)
                setError(data.message)
                return
            }
            getTeam().then(setTeam).finally(() => setLoaded(true))
            setSuccessPopUp(true)
            setEditShown(false)
            setError(data.message)
        }).catch((error) => console.log(error)).finally(() => setLoaded(true))
    }

    const [info, setInfo] = useState([])

    useEffect(() => {
        getCompanyProfile().then(setInfo).catch((error) => console.log(error))
    }, [])

    const [editPermissionShown, setEditPermissionShown] = useState(false)

    const [permissions, setPermissions] = useState([])
    const [permissionEditId, setPermissionEditId] = useState(null)

    function handleGetPermissions(id) {
        setLoaded(false)
        setPermissionEditId(id)
        getPermissions(id).then((data) => {
            setPermissions(data.map(group => ({
                ...group,
                permissions: group.permissions.map(p => ({
                    ...p,
                    checked: p.checked === true || p.checked === 1 || p.checked === "1"
                }))
            })))
        }).catch((error) => console.log(error)).finally(() => setLoaded(true))
    }

    function handlePermissionToggle(groupIndex, permKey) {
        setPermissions(prev => prev.map((group, i) => i !== groupIndex ? group : {
            ...group,
            permissions: group.permissions.map(p => p.key === permKey ? { ...p, checked: !p.checked } : p)
        }))
    }

    function handleEditPermission() {
        setLoaded(false)
        const permissionValues = {}
        permissions.forEach(group =>
            group.permissions.forEach(p => {
                if (p.checked) permissionValues[p.key] = "1"
            })
        )
        updatePermissions(permissionEditId, permissionValues).then((data) => {
            if (data.status === "error") {
                setEditPermissionShown(false)
                setErrorPopUp(true)
                setError(data.message)
                return
            }
            setSuccessPopUp(true)
            setEditPermissionShown(false)
            setError(data.message)
        }).catch((error) => console.log(error)).finally(() => setLoaded(true))
    }

    const [permissionName, setPermissionName] = useState("");
    const [permissonRole, setPermissionRole] = useState("");

    const [tableShown, setTableShown] = useState(false);

    return (
        <div className='flex flex-col items-center font-sf'>
            {tableShown && <AuthTable setTableShown={setTableShown} roles={roles} />}
            {(errorPopUp || addShown || editShown || inviteEditShown || editPermissionShown) && <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"></div>}
            {(!loaded || !translationLoaded) && (
                <div className="fixed inset-0 z-100 flex items-center justify-center bg-white/50 backdrop-blur-sm">
                    <ClipLoader
                        size={150}
                        color="#27c5d2"
                        aria-label="Loading Spinner"
                    />
                </div>
            )}
            {errorPopUp && <div className="fixed top-1/2 left-1/2 flex flex-col items-center justify-start p-10 -translate-x-1/2 -translate-y-1/2 h-auto w-1/2 bg-white border border-[#eee] rounded-lg z-50">
                <div onClick={() => setErrorPopUp(false)} className="self-end cursor-pointer">
                    <img src={close} alt="" />
                </div>
                <div className="border-4 border-[#f8bb86] w-fit rounded-full p-5">
                    <img src={mark} alt="" />
                </div>
                <div className="text-xl text-[#545454] pt-4">
                    {error}
                </div>
            </div>}
            {addShown && <div className="fixed top-1/2 left-1/2 flex max-[992px]:w-full flex-col items-start justify-start -translate-x-1/2 -translate-y-1/2  w-[25%] bg-white border border-[#eee] rounded-lg z-50">
                <div className="p-4 flex justify-between w-full items-center border-b border-[#dee2e6]">
                    <h2 className="text-xl text-[#212529] font-semibold">{translation?.data?.business?.user_invitation_code}</h2>
                    <img onClick={() => setAddShown(false)} className="w-6 h-6 cursor-pointer" src={close} alt="" />
                </div>
                <div className="w-full p-4">
                    <form onSubmit={handleAdd} className="w-full">
                        <div className="flex flex-col w-full mb-2">
                            <label className="text-[#212529] font-medium" htmlFor="name">{translation?.data?.business?.personal_fullname}</label>
                            <input value={name} onChange={(e) => setName(e.target.value)} className="border font-medium py-1.5 px-3 rounded-lg border-[#d9d9d9] focus:outline-none" type="text" name="name" id="name" placeholder={translation?.data?.business?.personal_fullname} />
                        </div>
                        <div className="flex flex-col w-full mb-2">
                            <label className="text-[#212529] font-medium" htmlFor="name">{translation?.data?.business?.email}</label>
                            <input value={email} onChange={(e) => setEmail(e.target.value)} className="border font-medium py-1.5 px-3 rounded-lg border-[#d9d9d9] focus:outline-none" type="email" name="mail" id="mail" placeholder={translation?.data?.business?.email} />
                        </div>
                        <div className="flex flex-col w-full mb-2">
                            <label className="text-[#212529] font-medium" htmlFor="phone">{translation?.data?.business?.phone}</label>
                            <div className="flex gap-3.75">
                                <select className="appearance-none border py-1.5 px-3 rounded-lg border-[#d9d9d9]" value={code} onChange={(e) => setCode(e.target.value)} name="" id="">
                                    <option value="90">(90)</option>
                                    <option value="357">(357)</option>
                                    <option value="971">(971)</option>
                                    <option value="357">(357)</option>
                                    <option value="01">(01)</option>
                                </select>
                                <input value={number} onChange={(e) => setNumber(e.target.value)} className="border font-medium py-1.5 px-3 rounded-lg w-full border-[#d9d9d9] focus:outline-none" type="tel" name="phone" id="phone" placeholder={translation?.data?.business?.phone} />
                            </div>
                        </div>
                        <div className="flex flex-col w-full mb-2">
                            <label className="text-[#212529] font-medium" htmlFor="role">{translation?.data?.business?.role}</label>
                            <div className="flex gap-1">
                                <select value={role} onChange={(e) => setRole(e.target.value)} required className="appearance-none border w-full py-1.5 px-3 rounded-lg border-[#d9d9d9] cursor-pointer" name="role" id="role">
                                    {roles.map(item => (
                                        <option value={item.key} key={item.key}>{item.title}</option>
                                    ))}
                                </select>
                                <button type="button" onClick={() => { setAddShown(false); setTableShown(true) }} className="py-2 px-5 rounded-lg bg-[#F1F1F1] cursor-pointer hover:bg-[#c3c3c3] transition-colors duration-300 ease-in-out">
                                    <img src={question} alt="" />
                                </button>
                            </div>
                        </div>
                        <div>
                            <p className="text-[#6c757d] font-medium">{translation?.data?.business?.notify_with_email_description}</p>
                        </div>
                        <div className="flex justify-end mt-4">
                            <button className="text-sm text-white cursor-pointer bg-[#27c5d2] py-2 px-5 rounded-lg font-semibold hover:bg-[#026872] transition-colors duration-300 ease-in-out" type="submit">{translation?.data?.business?.save}</button>
                        </div>
                    </form>
                </div>
            </div >}
            {editShown && <div className="fixed top-1/2 left-1/2 flex max-[992px]:w-full flex-col items-start justify-start -translate-x-1/2 -translate-y-1/2  w-[35%] bg-white border border-[#eee] rounded-lg z-50">
                <div className="p-4 flex justify-between w-full items-center border-b border-[#dee2e6]">
                    <h2 className="text-xl text-[#212529] font-semibold">{translation?.data?.business?.edit_personal}</h2>
                    <img onClick={() => setEditShown(false)} className="w-6 h-6 cursor-pointer" src={close} alt="" />
                </div>
                <div className="w-full p-4">
                    <form onSubmit={handleEdit} className="w-full">
                        <div className="flex flex-col w-full mb-2">
                            <label className="text-[#212529] font-medium" htmlFor="editName">{translation?.data?.business?.personal_fullname}</label>
                            <input value={editName} onChange={(e) => setEditName(e.target.value)} className="border text-[#212529] font-medium py-1.5 px-3 rounded-lg border-[#d9d9d9] focus:outline-none" type="text" name="name" id="editName" placeholder={translation?.data?.business?.personal_fullname} required />
                        </div>
                        <div className="flex flex-col w-full mb-2">
                            <label className="text-[#212529] font-medium" htmlFor="editMail">{translation?.data?.business?.email}</label>
                            <input disabled value={editEmail} onChange={(e) => setEditEmail(e.target.value)} className="border text-[#212529] font-medium py-1.5 px-3 rounded-lg bg-[#e9ecef] border-[#d9d9d9] focus:outline-none" type="email" name="mail" id="editMail" placeholder={translation?.data?.business?.email} required />
                        </div>
                        <div className="flex flex-col w-full mb-2">
                            <label className="text-[#212529] font-medium" htmlFor="editPhone">{translation?.data?.business?.phone}</label>
                            <div className="flex gap-3.75">
                                <select className="appearance-none border py-1.5 px-3 rounded-lg text-[#212529] font-medium border-[#d9d9d9]" value={editCode} onChange={(e) => setEditCode(e.target.value)} name="" id="">
                                    <option value="90">(90)</option>
                                    <option value="357">(357)</option>
                                    <option value="971">(971)</option>
                                    <option value="357">(357)</option>
                                    <option value="01">(01)</option>
                                </select>
                                <input value={editNumber} onChange={(e) => setEditNumber(e.target.value)} className="border text-[#212529] font-medium py-1.5 px-3 rounded-lg w-full border-[#d9d9d9] focus:outline-none" type="tel" name="phone" id="editPhone" placeholder={translation?.data?.business?.phone} required />
                            </div>
                        </div>
                        <div className="flex flex-col w-full mb-2">
                            <label className="text-[#212529] font-medium" htmlFor="editRole">{translation?.data?.business?.role}</label>
                            <select value={editRole} onChange={(e) => setEditRole(e.target.value)} required className="appearance-none border text-[#212529] font-medium py-1.5 px-3 rounded-lg border-[#d9d9d9] cursor-pointer" name="role" id="editRole">
                                {roles.map(item => (
                                    <option value={item.key} key={item.key}>{item.title}</option>
                                ))}
                            </select>
                        </div>
                        <div className="flex justify-end mt-4">
                            <button className="text-sm text-white cursor-pointer bg-[#27c5d2] py-2 px-5 rounded-lg font-semibold hover:bg-[#026872] transition-colors duration-300 ease-in-out" type="submit">{translation?.data?.business?.save}</button>
                        </div>
                    </form>
                </div>
            </div>
            }
            {inviteEditShown && <div className="fixed top-1/2 left-1/2 flex max-[992px]:w-full flex-col items-start justify-start -translate-x-1/2 -translate-y-1/2  w-[35%] bg-white border border-[#eee] rounded-lg z-50">
                <div className="p-4 flex justify-between w-full items-center border-b border-[#dee2e6]">
                    <h2 className="text-xl text-[#212529] font-semibold">{translation?.data?.business?.edit_user_invitation_code}</h2>
                    <img onClick={() => setInviteEditShown(false)} className="w-6 h-6 cursor-pointer" src={close} alt="" />
                </div>
                <div className="w-full p-4">
                    <form onSubmit={handleUpdateInvite} className="w-full">
                        <div className="flex flex-col w-full mb-2">
                            <label className="text-[#212529] font-medium" htmlFor="inviteEditName">{translation?.data?.business?.personal_fullname}</label>
                            <input value={inviteEditName} onChange={(e) => setInviteEditName(e.target.value)} className="border text-[#212529] font-medium py-1.5 px-3 rounded-lg border-[#d9d9d9] focus:outline-none" type="text" name="name" id="inviteEditName" placeholder={translation?.data?.business?.personal_fullname} required />
                        </div>
                        <div className="flex flex-col w-full mb-2">
                            <label className="text-[#212529] font-medium" htmlFor="inviteEditMail">{translation?.data?.business?.email}</label>
                            <input value={inviteEditEmail} disabled className="border font-medium py-1.5 px-3 rounded-lg border-[#d9d9d9] bg-[#f1f1f1] cursor-not-allowed text-[#6c757d] focus:outline-none" type="email" name="mail" id="inviteEditMail" placeholder={translation?.data?.business?.email} />
                        </div>
                        <div className="flex flex-col w-full mb-2">
                            <label className="text-[#212529] font-medium" htmlFor="inviteEditPhone">{translation?.data?.business?.phone}</label>
                            <div className="flex gap-3.75">
                                <select className="appearance-none border py-1.5 px-3 rounded-lg border-[#d9d9d9]" value={inviteEditCode} onChange={(e) => setInviteEditCode(e.target.value)} name="" id="">
                                    <option value="90">(90)</option>
                                    <option value="357">(357)</option>
                                    <option value="971">(971)</option>
                                    <option value="357">(357)</option>
                                    <option value="01">(01)</option>
                                </select>
                                <input value={inviteEditNumber} onChange={(e) => setInviteEditNumber(e.target.value)} className="border text-[#212529] font-medium py-1.5 px-3 rounded-lg w-full border-[#d9d9d9] focus:outline-none" type="tel" name="phone" id="inviteEditPhone" placeholder={translation?.data?.business?.phone} required />
                            </div>
                        </div>
                        <div className="flex flex-col w-full mb-2">
                            <label className="text-[#212529] font-medium" htmlFor="inviteEditRole">{translation?.data?.business?.role}</label>
                            <select value={inviteEditRole} onChange={(e) => setInviteEditRole(e.target.value)} required className="appearance-none border text-[#212529] font-medium py-1.5 px-3 rounded-lg border-[#d9d9d9] cursor-pointer" name="role" id="inviteEditRole">
                                {roles.map(item => (
                                    <option value={item.key} key={item.key}>{item.title}</option>
                                ))}
                            </select>
                        </div>
                        <div className="flex justify-end mt-4">
                            <button className="text-sm text-white cursor-pointer bg-[#27c5d2] py-2 px-5 rounded-lg font-semibold hover:bg-[#026872] transition-colors duration-300 ease-in-out" type="submit">{translation?.data?.business?.save}</button>
                        </div>
                    </form>
                </div>
            </div>
            }
            {editPermissionShown && <div className="fixed top-1/2 overflow-y-auto left-1/2 flex max-[992px]:w-full flex-col items-start justify-start -translate-x-1/2 -translate-y-1/2 h-full  w-[35%] bg-white border border-[#eee] rounded-lg z-50">
                <div className="p-4 flex justify-between w-full items-center border-b border-[#dee2e6]">
                    <h2 className="text-xl text-[#212529] font-semibold">{translation?.data?.business?.edit_personal_permissions}</h2>
                    <img onClick={() => setEditPermissionShown(false)} className="w-6 h-6 cursor-pointer" src={close} alt="" />
                </div>
                <div className="w-full p-4 flex flex-col">
                    <div className="bg-[#eeeeee] rounded-lg p-7.5 mb-5">
                        <p className="text-xl text-[#212529] font-semibold">{permissionName}</p>
                        <p className="text-sm text-[#747474] font-semibold">{permissonRole}</p>
                    </div>
                    {permissions.filter(item => (item.title !== "Panel Yetkileri" && item.title !== "Dashboard permissions" && item.title !== "Полномочия панели")).map((item, index) => (
                        <div key={index} className="p-3.75 border border-[#eee] rounded-lg mb-5">
                            <p className="p-3.75 mb-4 rounded-lg bg-[#eeeeee] text-[#212529] font-semibold">{item.title}</p>
                            <div>
                                {item.permissions.map(item => (
                                    <div className={`flex items-center gap-2.5 py-1 ${item.checked ? "opacity-70" : "opacity-100"}`} key={item.key}>
                                        <label className={`relative inline-flex items-center shrink-0 w-10 h-6.25 ${item.disabled ? "cursor-not-allowed" : "cursor-pointer"}`}>
                                            <input className="sr-only peer" onChange={() => handlePermissionToggle(index, item.key)} disabled={item?.disabled} checked={item?.checked} type="checkbox" />
                                            <span className="absolute inset-0 rounded-full bg-[#d9d9d9] peer-checked:bg-[#27c5d2] peer-disabled:opacity-60 transition-colors duration-300 ease-in-out"></span>
                                            <span className="absolute left-0.5 top-0.70 w-5 h-5 bg-white rounded-full transition-transform duration-300 ease-in-out peer-checked:translate-x-4"></span>
                                        </label>
                                        <label className="text-[#212529] text-base font-medium">{item.title}</label>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                    <div className="self-end">
                        <button onClick={handleEditPermission} className="bg-[#27c5d2] text-white font-semibold cursor-pointer hover:bg-[#026872] duration-300 ease-in-out rounded-lg py-2 px-5 text-sm">{translation?.data?.business?.update}</button>
                    </div>
                </div>
            </div>
            }
            {successPopUp && <div className="fixed flex items-center gap-2 right-4 rounded-lg font-semibold z-50 top-4 bg-[linear-gradient(to_right,rgb(0,176,155),rgb(150,201,61))] p-3 text-white">
                <p>{error}</p>
                <img onClick={() => setErrorPopUp(false)} className="w-5 h-5 cursor-pointer" src={whiteClose} alt="" />
            </div>}
            <Header />
            <div className="w-full bg-[#f8f8f8] flex justify-center py-2.5">
                <div className="w-full max-w-[90%] flex items-center gap-2">
                    <Link to={"/"} className="text-sm text-[#636363] font-medium hover:text-black transition-colors duration-300 ease-in-out">{translation?.data?.business?.home}</Link>
                    <p className="text-sm text-[#636363] font-medium">{">"}</p>
                    <Link to={"/company"} className="text-sm text-[#636363] font-medium hover:text-black transition-colors duration-300 ease-in-out">{translation?.data?.business?.my_portfolio}</Link>
                    <p className="text-sm text-[#636363] font-medium">{">"}</p>
                    <Link className="text-[#9a9898] text-sm font-semibold">{translation?.data?.business?.team}</Link>
                </div>
            </div>
            <CompanyHeader
                page="team"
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
                <div className="flex items-center justify-between">
                    <h2 className="text-[#212529] font-semibold text-[32px] mb-5">{translation?.data?.business?.company_team}</h2>
                    <div onClick={() => setAddShown(true)} className="bg-[#f1f1f1] text-[#4b4b4b] text-sm rounded-lg py-2 px-5 font-semibold cursor-pointer hover:bg-[#c3c3c3] transition-colors duration-300 ease-in-out">
                        {translation?.data?.business?.user_invitation_code}
                    </div>
                </div>
                <div className="flex flex-wrap justify-between items-stretch max-[992px]:flex-col">
                    {team.personals?.map(item => (
                        <TeamCard
                            key={item.id}
                            id={item.id}
                            name={item.name}
                            role={item.roles[0].title}
                            roleKey={item.roles[0].key}
                            email={item.contacts.email}
                            phone={item.contacts.phone.number}
                            code={item.contacts.phone.code}
                            is_active={item.is_active}
                            avatar={item.avatar}
                            whatsapp={item.contacts.whatsapp}
                            page="companyTeam"
                            handleToggleStatus={handleToggleStatus}
                            onEditClick={() => handleEditClick(item)}
                            setEditPermissionShown={setEditPermissionShown}
                            handleGetPermissions={handleGetPermissions}
                            setPermissionName={setPermissionName}
                            setPermissionRole={setPermissionRole}
                        />
                    ))}
                </div>
            </div>
            <div className="w-full max-w-[90%] mt-6 overflow-auto">
                <table className="w-full">
                    <thead>
                        <tr>
                            <th className="text-start bg-[#ececec] py-4 px-2.5 rounded-l-lg whitespace-nowrap">{translation?.data?.business?.invitation_code}</th>
                            <th className="text-start bg-[#ececec] py-4 px-2.5 whitespace-nowrap">{translation?.data?.business?.name}</th>
                            <th className="text-start bg-[#ececec] py-4 px-2.5 whitespace-nowrap">{translation?.data?.business?.role}</th>
                            <th className="text-start bg-[#ececec] py-4 px-2.5 whitespace-nowrap">{translation?.data?.business?.created_at}</th>
                            <th className="text-start bg-[#ececec] py-4 px-2.5 whitespace-nowrap">{translation?.data?.business?.expired_at}</th>
                            <th className="text-end bg-[#ececec] py-4 px-2.5 rounded-r-lg whitespace-nowrap">{translation?.data?.business?.actions}</th>
                        </tr>
                    </thead>
                    <tbody>
                        {invitations?.invitations?.map(item => (
                            <UserInvite
                                key={item.id}
                                id={item.id}
                                code={item.code}
                                name={item.name}
                                role={item.role.title}
                                created_at={item.created_at}
                                expiry_at={item.expiry_at}
                                handleDelete={handleDelete}
                                setErrorPopUp={setErrorPopUp}
                                onEditClick={() => handleInviteEditClick(item)}
                            />
                        ))}
                    </tbody>
                </table>
            </div>
            <div className='w-full mt-40 mb-30 max-[992px]:my-7.5'>
                <AppLinks />
            </div>
            <div className='w-full'>
                <Footer />
            </div>
        </div >
    )
}