import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

type TypingState = {
    difficulty : "Easy" | "Medium" | "Hard"
    mode: "Timed(60s)" | "Passage"
    WPM: number,
    isStarted: boolean
    time: number
    accuracy: number
    isFinished: boolean
    typedMatches: string[],
    typedUnMatches?: string[]
    status:"baseline" | "highscore" | ""
}

type TypingInfos = {
    typeData: string
    typed: string
    time: number
}

const initialState: TypingState = {
    difficulty: "Easy",
    mode: "Timed(60s)",
    WPM: 0,
    isStarted: false,
    time: 0,
    accuracy:0,
    isFinished: false,
    typedMatches: [],
    typedUnMatches: [],
    status: ""
}

const typeSlice = createSlice({
    name:"type",
    initialState,
    reducers: {
        setDifficulty: (state, action: PayloadAction<TypingState["difficulty"]>) => {
            state.difficulty = action.payload
        },
        setMode: (state, action: PayloadAction<TypingState["mode"]>) => {
            state.mode = action.payload
        },
        calculateWPM: (state, action: PayloadAction<TypingInfos>) => {
            const matches = action.payload.typeData.split("").filter((char,i) => (
                char === action.payload.typed[i]
            ))
            state.typedMatches = matches
            const unmatches = action.payload.typeData.split("").filter((char,i) => (
                char !== action.payload.typed[i]
            ))
            state.typedUnMatches = unmatches
            state.WPM = action.payload.time === 0 ? 0 : Math.floor((matches.length/5)/(action.payload.time/60))
            state.accuracy = action.payload.typed.length === 0
                ? 100
                : Math.floor((matches.length / action.payload.typed.length) * 100)
        },
        setStartTyping: (state, action: PayloadAction<boolean>) => {
            state.isStarted = action.payload
        },
        setTime: (state, action: PayloadAction<number>) => {
            state.time = action.payload
        },
        setIsFinished: (state, action: PayloadAction<boolean>) => {
            state.isFinished = action.payload
        },
        setStatus: (state, action: PayloadAction<TypingState["status"]>) => {
            state.status = action.payload
        }
    }
})


export const {setDifficulty, setMode, setStartTyping, calculateWPM, setTime, setIsFinished,setStatus} = typeSlice.actions
export default typeSlice.reducer 