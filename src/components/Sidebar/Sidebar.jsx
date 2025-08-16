import React, { useContext, useState } from 'react'
import './Sidebar.css'
import {assets} from '../../assets/assets'
import { Context } from '../../context/Context'
const Sidebar = () => {

  const [extended,setextended] = useState(false);
  const {onSent,previousPrompt,setRecentPrompt,newChat} = useContext(Context)
  
  const loadPrompt = async(prompt)=>{
    setRecentPrompt(prompt)
     await onSent(prompt)
  }

  return (
    <div className='sidebar'>
    <div className="top">
        <img onClick={()=>setextended(prev=>!prev)} className="menu"src= {assets.menu_icon}/>
        <div onClick={()=>{newChat()}} className="newchat">
          <img src = {assets.plus_icon}/>
         {extended ?  <p>New Chat</p> : null}
        </div>
        {extended ?
        <div className="recent">
          <p className="recentitle">Recent</p>
          {previousPrompt.map((item,index)=>{
                    return(
                       <div onClick={()=>{loadPrompt(item)}} className="recententry">
                         <img src={assets.message_icon}/>
                        <p>{item.slice(0,18)}...</p>
                       </div>
                    )
          })}
          
        </div>
         : null}
        
    </div>
    <div className="bottom">
      <div className="bottomitem recententry" >
        <img src={assets.question_icon}></img>
       {extended ?  <p>Help</p> : null }
      </div>
      <div className="bottomitem recententry" >
        <img src={assets.history_icon}></img>
       {extended  ?  <p>Activity</p> : null}
      </div>
      <div className="bottomitem recententry" >
        <img src={assets.setting_icon}></img>
        {extended ? <p>Setting</p> : null}
      </div>
      
    </div>

    </div>
  )
}

export default Sidebar