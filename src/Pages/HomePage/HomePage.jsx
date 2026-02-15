import { HeaderMenu } from "../../Components/HeaderMenu/HeaderMenu"
import { FirstSection } from "../../Components/Sections/FirstSection/FirstSection"


export const HomePage = () =>{
    return(
        <div className="HomePage">
            <HeaderMenu/>
            <FirstSection/>
        </div>
    )
}