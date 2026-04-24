import logoDesktop from "../assets/images/logo-large.svg"
import logoMobile from "../assets/images/logo-small.svg"
import throphy from "../assets/images/icon-personal-best.svg"
import dropdownIcon from "../assets/images/icon-down-arrow.svg"
import { useEffect, useState } from "react"
import { useDispatch, useSelector } from "react-redux"
import type { RootState } from "../features/store"
import { setDifficulty, setMode, setStatus } from "../features/typeSlice/typeSlice"

function Header() {
    const WPM = useSelector((state: RootState) => state.type.WPM)
    const mode = useSelector((state: RootState) => state.type.mode)
    const difficulty = useSelector((state: RootState) => state.type.difficulty)
    const dispatch = useDispatch()
    const [dropdown, setDropdown] = useState<"difficulty" | "mode" | null>()
    const difficulties = ["Easy", "Medium", "Hard"] as const
    const modes = ["Timed(60s)", "Passage"] as const
    const time = useSelector((state: RootState) => state.type.time)
    const accuracy = useSelector((state: RootState) => state.type.accuracy)
    const [bestWPM, setBestWPM] = useState(WPM)
    const isFinished = useSelector((state: RootState) => state.type.isFinished)

    const toggleDropdown = (name: "difficulty" | "mode") => {
        setDropdown(prev => prev === name ? null : name)
    }

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60)
        const secs = seconds % 60
        return `${mins}:${secs.toString().padStart(2, "0")}`
    }

    useEffect(() => {
        if(isFinished) {
            setBestWPM(prev => {
                if (prev > WPM) {
                    dispatch(setStatus(""))
                    return prev
                } else {
                    if(prev === 0) {
                        dispatch(setStatus("baseline"))
                    }else {
                        dispatch(setStatus("highscore"))
                    }
                    return WPM
                }
            })
        }
    },[WPM, isFinished])

    return (
        <div className="flex flex-col text-white">
            <div className="flex justify-between">
                <div className="flex md:hidden">
                    <img src={logoMobile} alt="logoMobile" />
                </div>
                <div className="hidden md:flex">
                    <img src={logoDesktop} alt="logoDesktop" />
                </div>
                <div className="flex items-center gap-2"><img src={throphy} alt="thropy" /><h1 className="text-neutral-500">Personel Best:</h1><p>{bestWPM} WPM</p></div>
            </div>
            {!isFinished && <div className="border-b border-b-neutral-500 flex flex-col md:flex-row md:justify-between mt-12 pb-4">
                <div className="flex">
                    <div className="flex flex-col md:flex-row items-center gap-2 border-r border-r-neutral-500 pr-4 flex-1"><h1 className="text-neutral-500">WPM:</h1><p className="font-bold text-xl">{WPM}</p></div>
                    <div className="flex flex-col md:flex-row items-center gap-2 border-r border-r-neutral-500 px-4 flex-1"><h1 className="text-neutral-500">Accuracy:</h1><p className="font-bold text-xl">{accuracy}%</p></div>
                    <div className="flex flex-col md:flex-row items-center gap-2 pl-4 flex-1"><h1 className="text-neutral-500">Time:</h1><p className="font-bold text-xl">{formatTime(time)}</p></div>
                </div>
                <div className="flex mt-4 md:mt-0 w-full md:w-auto gap-2">
                    <div className="relative flex items-center gap-2 md:border-r md:border-r-neutral-500 md:pr-4 flex-1">
                        <h1 className="hidden md:block text-neutral-500">Difficulty:</h1>
                        {/* Desktop butonlar */}
                        <div className="hidden md:flex gap-1">
                            {
                                difficulties.map(d => (
                                    <button key={d} className={`${d === difficulty ? "border-blue-400 text-blue-400" : ""} cursor-pointer border rounded-lg p-1 text-xs`} onClick={() => dispatch(setDifficulty(d))}>{d}</button>
                                ))
                            }
                        </div>
                        {/* Mobile dropdown */}
                        <div className="md:hidden w-full">
                            <div onClick={() => toggleDropdown("difficulty")} className="flex gap-2 cursor-pointer border rounded-lg items-center justify-center p-1">{difficulty}
                                <img src={dropdownIcon} alt="dropdownIcon" />
                            </div>
                            <div className="absolute w-full bg-neutral-800 rounded-lg [&>*:last-child]:border-b-0 mt-2 z-50">
                                {
                                    dropdown === "difficulty" &&

                                    difficulties.map(d => (
                                        <div key={d} className={`${d === difficulty ? "text-blue-400 border-b-white" : ""} flex items-center justify-center cursor-pointer border-b p-2`} onClick={() => {
                                            dispatch(setDifficulty(d))
                                            setDropdown(null)
                                        }}>{d}</div>
                                    ))
                                }
                            </div>
                        </div>
                    </div>
                    <div className="hidden md:flex items-center gap-2 pl-4 flex-1">
                        <h1 className="text-neutral-500">Mode:</h1>
                        {/* Desktop modes */}
                        {
                            modes.map(m => (
                                <button key={m} className={`${mode === m ? "border-blue-400 text-blue-400" : ""} cursor-pointer border rounded-lg p-1 text-xs`} onClick={() => dispatch(setMode(m))}>{m}</button>
                            ))
                        }
                    </div>
                    {/* Mobile dropdown */}
                    <div className="relative md:hidden w-full flex-1">
                        <div onClick={() => toggleDropdown("mode")} className="flex gap-2 cursor-pointer border rounded-lg items-center justify-center p-1">{mode}
                            <img src={dropdownIcon} alt="dropdownIcon" />
                        </div>
                        <div className="absolute w-full bg-neutral-800 rounded-lg [&>*:last-child]:border-b-0 mt-2 z-50">
                            {
                                dropdown === "mode" &&

                                modes.map(m => (
                                    <div key={m} className={`${mode === m ? "border-b-white text-blue-400" : ""} flex items-center justify-center cursor-pointer border-b p-2`} onClick={() => {
                                        dispatch(setMode(m))
                                        setDropdown(null)
                                    }}>{m}</div>
                                ))
                            }
                        </div>
                    </div>
                </div>
            </div>}
            
        </div>
    )
}

export default Header