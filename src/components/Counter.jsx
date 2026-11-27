import {useState} from "react";

function Counter() {
    //data == state == reactive
    const [myNumber,setMyNumber] =useState(10)
    function btnClicked() {
        console.log(myNumber)
        //alert(myNumber)
        setMyNumber(prev => prev + 2)
    }
    return (
        <>
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-sm-3"></div>
                    <h2 className="text-info text-center">{myNumber}</h2>
                    <button className="btn btn-danger w-100"onClick={btnClicked}>Click to Count</button>
                </div>
            </div>
        </>
    )
}
export default  Counter;