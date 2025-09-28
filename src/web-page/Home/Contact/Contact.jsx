// css file
import "./Contact.css"
// image file
import facebook from "../../../assets/Home/Contact/facebook.svg"
import gmail from "../../../assets/Home/Contact/gmail.svg"
import linkIn from "../../../assets/Home/Contact/linkIn.svg"
import phone from "../../../assets/Home/Contact/phone.svg"


function contactCard(item){
    return(
        <div  className="contact-card">
            <a target="_blank" href={item.link}>
                <img src={item.image} alt="" />
            </a>
            <h3>{item.media}</h3>
            <p>{item.contact}</p>
        </div>
    )
}

function Contact(){
    let contactData = [
        {
            media:"Facebook",
            contact:"Nantasak Chaikhwan",
            image:facebook,
            link:"https://web.facebook.com/NantasakC/"
        },
        {
            media:"Gmail",
            contact:"Chaikhwan32@gmail.com",
            image:gmail,
            link:"https://www.google.com/"
        },
        {
            media:"LinkedIn",
            contact:"Nantasak Chaikhwan",
            image:linkIn,
            link:"https://linkedin.com/in/nantasak"
        },
        {
            media:"Phone Number",
            contact:"063-313-2616",
            image:phone,
            link:""
        },
    ]


    return (
        <div className="contact" id="contact">
            <div className="contact-contain">
                <h2>Contact</h2>
                <div className="contact-box">
                    {
                        contactData.map(contactCard)
                    }
                    <div className="contact-line-row-1"></div>
                    <div className="contact-line-row-2"></div>
                    <div className="contact-line-colum-1"></div>
                    <div className="contact-line-colum-2"></div>
                </div>
            </div>
        </div>
    )
}

export default Contact;