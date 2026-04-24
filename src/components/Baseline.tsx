import { useDispatch, useSelector } from 'react-redux'
import type { RootState } from '../features/store'
import completed from "../assets/images/icon-completed.svg"
import restart from "../assets/images/icon-restart.svg"
import { setIsFinished } from '../features/typeSlice/typeSlice'
import confetti from "../assets/images/pattern-confetti.svg"
import newPersonelBest from "../assets/images/icon-new-pb.svg"
import star1 from "../assets/images/pattern-star-1.svg"
import star2 from "../assets/images/pattern-star-2.svg"

function Baseline() {
    const dispatch = useDispatch()
    const WPM = useSelector((state: RootState) => state.type.WPM)
    const accuracy = useSelector((state: RootState) => state.type.accuracy)
    const matches = useSelector((state: RootState) => state.type.typedMatches)
    const unmatches = useSelector((state: RootState) => state.type.typedUnMatches)
    const status = useSelector((state: RootState) => state.type.status)

    return (
        <div className='flex flex-col text-white items-center gap-6 mt-12 min-h-0'>
            {status !== "highscore" && <img src={star2} alt="star2" className='absolute top-20 w-8 h-8 left-6 sm:bottom-4 sm:w-16 sm:h-16' />}
            {status === "highscore" ? <img src={newPersonelBest} alt="new-personal-best" className='w-16 h-16' /> : 
                <div className='bg-[#19261d] w-32 h-32 rounded-full flex items-center justify-center'>
                    <div className='flex items-center justify-center h-24 w-24 bg-[#244830] rounded-full'>
                        <img src={completed} alt="completed" className='w-16 h-16' />
                    </div>
                </div>}
            <h1 className="text-4xl font-bold text-center">{status === "baseline" ? "Baseline Established" : status === "highscore" ? "New High Score!" : "Test Complete!"}</h1>
            <p className='text-neutral-500 text-center'>{status === "baseline" ? "You've set the bar. Now the real challange begins -- time to beat it!" : status === "highscore" ? "Congratulations! You've achieved a new high score!" : "Solid run. keep pushing to beat your high score!"}</p>
            <div className='flex flex-col justify-center sm:flex-row gap-4 w-full'>
                <div className='border border-neutral-500 w-full sm:w-34 rounded-lg sm:h-17 p-2'><h1 className='text-neutral-500'>WPM:</h1><p className='font-bold'>{WPM}</p></div>
                <div className='border border-neutral-500 w-full sm:w-34 rounded-lg sm:h-17 p-2'><h1 className='text-neutral-500'>Accuracy:</h1><p className='text-red-500 font-bold'>{accuracy}%</p></div>
                <div className='border border-neutral-500 w-full sm:w-34 rounded-lg sm:h-17 p-2'><h1 className='text-neutral-500'>Characters:</h1><p className='font-bold'><span className='text-green-500'>{matches.length}</span>/<span className='text-red-500'>{unmatches?.length}</span></p></div>
            </div>
            {status !== "highscore" && <img src={star1} alt="star1" className='absolute bottom-20 w-8 h-8 right-6 sm:bottom-4 sm:w-16 sm:h-16' />}
            <div className='flex items-center justify-center bg-white text-black w-48 gap-2 h-12 font-bold rounded-lg p-4' onClick={() => dispatch(setIsFinished(false))}>{status === "" ? "Go Again" : "Beat this score"} <img src={restart} alt="restart" className='w-4 h-4 invert' /></div>
            {status === "highscore" && <img src={confetti} alt="confetti" className='w-full h-full' />}
        </div>
    )
}

export default Baseline