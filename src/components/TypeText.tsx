import { useDispatch, useSelector } from "react-redux"
import data from "../data.json"
import type { RootState } from "../features/store"
import { useEffect, useMemo, useState } from "react"
import { calculateWPM, setIsFinished, setStartTyping, setTime } from "../features/typeSlice/typeSlice"

function TypeText() {
    const time = useSelector((state: RootState) => state.type.time)
    const dispatch = useDispatch()
    const startTyping = useSelector((state: RootState) => state.type.isStarted)
    const [started, setStarted]= useState(false)
    const difficulty = useSelector((state: RootState) => state.type.difficulty)
    const [typed, setTyped] = useState("")
    const [seconds, setSeconds] = useState(0);
    const mode = useSelector((state: RootState) => state.type.mode)
    const isFinished = useSelector((state: RootState) => state.type.isFinished)

    const typeData = useMemo(() => {
        const random = Math.floor(Math.random() * 9)
        return data[difficulty][random].text
    }, [difficulty]) 

    useEffect(() => {
      const handleKey = (e: KeyboardEvent) => {
        if(!started) return
        // If typing hasn't started yet and user presses a printable key or space,
        // start the test. For Timed mode, reset the timer to 60s on user action
        if(!startTyping && (e.key.length >= 1 || e.key === " ")) {
          if (mode === "Timed(60s)" && seconds === 0) {
            setSeconds(60)
            dispatch(setTime(60))
          }
          dispatch(setStartTyping(true))
          dispatch(setIsFinished(false))
        }
        if(e.key === "Backspace") {
          setTyped(prev => {
            if (prev.endsWith(" ")) {
              return prev
            }
            return prev.slice(0, -1)
          })
        } else if(e.key === " ") {
          e.preventDefault()
          setTyped(prev => {
            const nextSpace = typeData.indexOf(" ", prev.length)
            if (nextSpace === -1) return prev
            // Mevcut typed'ı koru, sadece eksik kısmı boşlukla doldur
            const filled = prev + " ".repeat(nextSpace + 1 - prev.length)
            return filled
          })
        } else if (e.key.length === 1){
          setTyped(prev => prev + e.key)
        }
      }
      window.addEventListener("keydown", handleKey)
      return () => window.removeEventListener("keydown", handleKey)
    },[typeData, started, startTyping, mode, seconds, dispatch])

    useEffect(() => {
      if(mode === "Timed(60s)") {
        setSeconds(60)
        dispatch(setStartTyping(false))
        dispatch(setIsFinished(false))
      }else {
        setSeconds(0)
        dispatch(setStartTyping(false))
        dispatch(setIsFinished(false))
      }
      setTyped("")
    },[mode, difficulty])

    useEffect(() => {
      // run the interval while typing; do not dispatch inside setState updater to avoid
      // causing other components to update during TypeText render
      if (!startTyping) return
      if (isFinished) return
      const timer = setInterval(() => {
        if (mode === "Timed(60s)") {
          setSeconds(prev => (prev > 0 ? prev - 1 : 0))
        } else if (mode === "Passage") {
          setSeconds(prev => prev + 1)
        }
      }, 1000)
      return () => clearInterval(timer)
    }, [startTyping, mode, isFinished])

    // Sync redux time after seconds state changes (runs after render)
    useEffect(() => {
      dispatch(setTime(seconds))
    }, [seconds, dispatch])



    useEffect(() => {
      if (isFinished) return
      const elapsed = mode === "Timed(60s)" ? 60 - seconds : seconds
      dispatch(calculateWPM({ typeData, typed, time: elapsed }))
    }, [seconds, mode, startTyping, time, isFinished, typed, dispatch])


    console.log("starttyp1", startTyping)
  useEffect(() => {
    if (startTyping && time === 0 && mode === "Timed(60s)") {
      const elapsed = mode === "Timed(60s)" ? 60 - seconds : seconds
      // Record final WPM before clearing typed
      dispatch(calculateWPM({ typeData, typed, time: elapsed }))
      // Defer Redux updates and clearing so Header updates after render
      setTimeout(() => {
        dispatch(setIsFinished(true))
        dispatch(setStartTyping(false))
        dispatch(setTime(0))
        setSeconds(0)
        setTyped("")
      }, 0)
    } else if (typed.length >= typeData.length) {
      const elapsed = mode === "Timed(60s)" ? 60 - seconds : seconds
      dispatch(calculateWPM({ typeData, typed, time: elapsed }))
      setTimeout(() => {
        dispatch(setIsFinished(true))
        dispatch(setStartTyping(false))
        dispatch(setTime(0))
        setSeconds(0)
        setTyped("")
      }, 0)
    }
  }, [time, mode, typed, startTyping, dispatch, seconds, typeData])
  console.log("starttyp2", startTyping)
    console.log("isfinished", isFinished)

  const handleRestart = () => {
    setTyped("");
    if (mode === "Timed(60s)") {
      setSeconds(60);
      dispatch(setTime(60));
    } else {
      setSeconds(0);
      dispatch(setTime(0));
    }
    setStarted(true);
    dispatch(setStartTyping(false));
    dispatch(setIsFinished(false));
  }

  return (
    <div className="relative text-3xl mt-7">
      {
        typeData.split("").map((char, i) => (
          <span key={i} className={i < typed.length ? typed[i] === char ? "text-green-500" : "text-red-500 underline":
            i === typed.length ? started ? "text-neutral-500 rounded-md bg-neutral-600":"" : "text-neutral-500"}>{char}</span>
        ))
      }

      <div className="mt-8">
        <div className="border-t border-neutral-700 w-full" />
        <div className="flex justify-center mt-6">
          <button onClick={handleRestart} className="bg-neutral-800 text-white px-4 py-2 rounded-md border border-neutral-700 hover:border-white flex items-center gap-2 text-base">
            Restart Test <span className="text-sm">⟲</span>
          </button>
        </div>
      </div>

      {
        !started &&
        <div className="absolute inset-0 bg-linear-to-b from-transparent  backdrop-blur-sm flex flex-col items-center justify-center gap-2" onClick={() => setStarted(true)}>
            <button onClick={() => setStarted(true)} className="border border-transparent bg-blue-600 text-white rounded-lg text-base font-bold p-2 hover:border-white">Start Typing Test</button>
          <p className="text-white text-sm font-bold">Or click the text and start typing</p>
        </div>
      }  
    </div>
  )
}

export default TypeText