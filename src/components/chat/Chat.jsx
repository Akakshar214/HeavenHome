import { useState } from "react";
import "./chat.scss";

function Chat() {
  const [chat, setChat] = useState(true);
  return (
    <div className="chat">
      <div className="messages">
        <h1>Messages</h1>
        <div className="message">
          <img
            src="https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
            alt=""
          />
          <span>Soham</span>
          <p>There are 4 houses to be rented</p>
        </div>
        <div className="message">
          <img
            src="https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
            alt=""
          />
          <span>Shatadru</span>
          <p>I want a 2 BHK flat in Gurugram</p>
        </div>
        <div className="message">
          <img
            src="https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
            alt=""
          />
          <span>Ram</span>
          <p>I want a Motgage a falt.</p>
        </div>
        <div className="message">
          <img
            src="https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
            alt=""
          />
          <span>Sam</span>
          <p>I wantto sell a 4 BHK flat in dwarka.</p>
        </div>
        <div className="message">
          <img
            src="https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
            alt=""
          />
          <span>Chaitannya</span>
          <p>I want to buy a Penthouse in Sakte</p>
        </div>
        <div className="message">
          <img
            src="https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
            alt=""
          />
          <span>Priyanshu</span>
          <p>I want to a sell a 3 BHK flat in Delhi.</p>
        </div>
      </div>
      {chat && (
        <div className="chatBox">
          <div className="top">
            <div className="user">
              <img
                src="https://images.pexels.com/photos/91227/pexels-photo-91227.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
                alt=""
              />
              Akakshar
            </div>
            <span className="close" onClick={()=>setChat(null)}>X</span>
          </div>
          <div className="center">
            <div className="chatMessage">
              <p>I want a 2 BHK flat in Gurugram</p>
              <span>1 hour ago</span>
            </div>
            <div className="chatMessage own">
              <p>Whats your Budget Sir?</p>
              <span>1 hour ago</span>
            </div>
            <div className="chatMessage">
              <p>As such no issue in budget but the flat should be good in condition.</p>
              <span>1 hour ago</span>
            </div>
            <div className="chatMessage own">
              <p>Ok and Locality preferences?</p>
              <span>1 hour ago</span>
            </div>
            <div className="chatMessage">
              <p>Its better to look around or in Camellias</p>
              <span>1 hour ago</span>
            </div>
            <div className="chatMessage own">
              <p>ok! What are your requirements?</p>
              <span>1 hour ago</span>
            </div>
            <div className="chatMessage">
              <p>I want a good spacious flat,east facing,it should also include attached washrooms,moreover fully furnished.</p>
              <span>1 hour ago</span>
            </div>
            <div className="chatMessage own">
              <p>I have a 3 BHK in Camellias,matching your requirements.</p>
              <span>1 hour ago</span>
            </div>
          </div>
          <div className="bottom">
            <textarea></textarea>
            <button>Send</button>
          </div>
        </div>
      )}
    </div>
  );
}

export default Chat;
