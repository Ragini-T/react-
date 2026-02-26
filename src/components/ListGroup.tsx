// import {Fragment} from "react"
import { MouseEvent, useState } from "react";
function ListGroup({name}) {
  let items = ["tg", "ap", "kerela", "goa", "manali"];
let selectedIndex =0;
// hook
useState
  const handleClick =(event:MouseEvent) => console.log(event)
  //    items=[]

  // if(items.length==0)
  //     return<> <h1>List</h1>
  //     <p>no item found</p></>

  return (
    <>
      <h1>list</h1>
      {/* {items.length==0 ? <p> no item found</p> : null} */}
      {items.length == 0 && <p>no items found</p>}
      <ul className="list-group">
        {items.map((item,index) => (
          <li
          style={{""}}
            className={ selectedIndex=== index ? 'list-group-item active': 'list-group-item'}
            key={item}
            onClick={handleClick}
          >
            {item}
          </li>
        ))}
      </ul>
    </>
  );
}
export default ListGroup;
