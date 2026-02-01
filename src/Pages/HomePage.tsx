import { Header } from "../Header/Header"
import DreamJob from "./DreamJob"

export const HomePage = () => {
    return(
        <div className="min-h-[100vh] bg-mine-shaft-950 font-['Poppins']">
            <Header />
            <DreamJob />
        </div>
        
    )
}