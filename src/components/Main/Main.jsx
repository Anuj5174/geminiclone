import React, { useContext ,useState} from 'react'
import './Main.css'
import { assets } from '../../assets/assets'
import { Context } from '../../context/Context'
const Main = () => {
    const {onSent, recentPrompt,showResult,loading,resultData,setInput,input} = useContext(Context)
    const [selectedImage, setSelectedImage] = useState(null)
    const handleFileChange = (e) => {
        const file = e.target.files[0]
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setSelectedImage(reader.result);
                sendImageToGemini(reader.result);
            };
            reader.readAsDataURL(file);
        }
        
    }
  return(
    <div className='main'>
        <div className="nav">
            <p>Gemini</p>
            <img src = {assets.user_icon}/>
        </div>
        <div className="maincontainer">
            {!showResult ? <>
               <div className="greet">
                <p><span>Hello Anuj</span></p>
                <p>How can i help you today?</p>
            </div>
            <div className="cards">
                <div className="card">
                    <p>Suggest beautiful places to see on an upcoming road trip</p>
                    <img src={assets.compass_icon}/>
                </div>
                <div className="card">
                    <p>Brainstorms team bonding activites for our work treat</p>
                    <img src={assets.bulb_icon}/>
                </div>
                 <div className="card">
                    <p>Briefly summarize this concept : Planning</p>
                    <img src={assets.message_icon}/>
                </div>
                 <div className="card">
                    <p>Improve the readability of code</p>
                    <img src={assets.code_icon}/>
                </div>
            </div>
            </> 
             : 
             <div className="result">
                <div className="resulttitle">
                    <img src = {assets.user_icon} />
                    <p>{recentPrompt}</p>
                </div>
                <div className="resultdata">
                    <img src={assets.gemini_icon}/> 
                    {loading ? 
                    <div className="loader">
                    <hr />
                    <hr />
                    <hr />
                    </div> 
                    :<p dangerouslySetInnerHTML={{__html:resultData}}></p>
                    }
                </div>
             </div>
             }
         
            <div className="mainbottom">
                <div className="searchbox">
                    <input onChange={(e)=>setInput(e.target.value)} value={input} type='text' placeholder='Enter yout prompt'/>
                    <div>
                        <label htmlFor='fileInput'><img src={assets.gallery_icon} style={{cursor:'pointer'}}/></label>    
                       <input type='file' accept="image/*" onChange={handleFileChange} style={{display:"none"}} id='fileInput'/>
                        {input ? <img onClick={()=>onSent()}src={assets.send_icon}/> :null}
                    </div>
                </div>
                {selectedImage && (
                <div className="image-preview">
                <img src={selectedImage} alt="Preview" style={{ maxHeight: "150px", marginTop: "10px" }} />
                </div>
                 )}
                <p className="bottominfo">
                    Gemini can give inccurrate information , please double check it</p>
            </div>
        </div>

    </div>
  )
}
export default Main