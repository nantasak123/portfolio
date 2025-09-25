// pdf file
import resume from "../../../../assets/Home/Header/pdf/resume.pdf"
import profile from "../../../../assets/Home/Header/profile.jpg"
// css file
import "./HeaderContain.css"

function HeaderContain(){
    return(
        <div className="header-contain">
            <div className="header-contain-1">
                <h1>
                    Hello, My name is Nantasak, <br />
                    Front end Developer.
                </h1>
                <p>
                    สวัสดีครับ ผมชื่อ นันทศักดิ์ ไชยขวัญ ชื่อเล่น ฟลุก เกิดปี ค.ศ.2000 เว็บไซต์นี้ใช้เพื่อแสดงผลงาน mini project ที่เคยทำมาแล้ว สามารถกดปุ่ม Download ข้างล่างเพื่อ โหลดไฟล์ Resume เพิ่มเติ่มได้เลยครับ 
                </p>
                <a href={resume} download>Download Resume</a>
            </div>
            <div className="header-contain-2">
                <img src={profile} alt="" />
            </div>
        </div>
    )
}
export default HeaderContain;