// image file 
import agencio from "../../../assets/Home/Works/agencio.png"
import digital_agency from "../../../assets/Home/Works/digital_agency.png"
import education from "../../../assets/Home/Works/education.png"
import travel_company from "../../../assets/Home/Works/travel_company.png"
// css file 
import "./Works.css"
// component file
function worksCard(item,index){
    return(
        <a target="_blank" href={item.link} className={`works-card`}>
            <img src={item.image} alt="" />
            <div className="works-detail">
                <h3>{item.projectName}</h3>
                <span>{item.years}</span>
            </div>
        </a>
    )
}

function Works(){
    let projectData = [
        {
            projectName:"Agencio",
            years:2025,
            image:agencio,
            link:"https://nantasak-project-agencio.netlify.app/"
        },
        {
            projectName:"Education",
            years:2025,
            image:education,
            link:"https://nantasak-project-education.netlify.app/"
        },
        {
            projectName:"Travel Company",
            years:2025,
            image:travel_company,
            link:"https://nantasak-travell-company.netlify.app/"
        },
        {
            projectName:"Digital Agency",
            years:2025,
            image:digital_agency,
            link:"https://nantasak-digital-agency.netlify.app/"
        }
    ]
    return(
        <div className="works" id="mini-project">
            <h3>Mini Project</h3>
            <div className="works-contain">
                {
                    projectData.map(worksCard)
                }
            </div>
        </div>
    )
}

export default Works;