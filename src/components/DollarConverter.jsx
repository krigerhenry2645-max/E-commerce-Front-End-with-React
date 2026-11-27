import {useState} from "react";

export function DollarConverter() {
    const [convertedAmount,setConvertedAmount] = useState(0)

    function handleAmountChange(e) {
        let amount = e.target.value
        let dollars = amount/130
        dollars = Math.round(dollars*100)/100
        setConvertedAmount(dollars)
    }
    return(<>
        <div className="container">
            <div className="row justify-content-center">
                <div className="col-sm-4 pt-4">
                    <input type="number" onChange={handleAmountChange} placeholder="Enter Amount Ksh" className="form-control" />
                    <p className="text-center">{convertedAmount}USD</p>
                </div>
            </div>
        </div>
        </>)
}