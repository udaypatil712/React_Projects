import React from "react";
function UserCard(props){
    return  <div id="form">
          <h1 >{props.name}</h1>
          <h2>{props.no}</h2>
          <p>{props.desc}</p>
    </div>
 
}
export default UserCard;