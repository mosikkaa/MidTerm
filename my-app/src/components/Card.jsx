import React, {useState} from "react";
import Oval from "../assets/Oval.svg"
import Oval2 from "../assets/Oval2.svg"



export const Card = () => {

    const [name, setName] = useState("JANE APPLESEED");
    const [card,setCard] = useState('0000 0000 0000 0000');
    const [cvc, setCvc] = useState("000");
    const [month,setMonth] = useState('00');
    const [year,setYear] = useState('00');

    if(!name){
        setName('JANE APPLESEED');
    }
    if(!card){
        setCard('0000 0000 0000 0000');
    }
    if(!cvc){
        setCvc('000');
    }
    if(!month){
        setMonth('00');
    }
    if(!year){
        setYear('00');
    }

   function onSubmit(){
       const regName = /^[a-z -\']+$/ ;
       const mastercardRegEx = /^(?:5[1-5][0-9]{14})$/;
       const cvcRegEx = /^\d{3}$/ ;
       const yearRegEx = /^\d{2}$/;
       const monthRegEx = /\d{2}/;
       const nameInput = document.getElementById("cardname").value;
       const cardInput = document.getElementById("cardNumber").value;
       const YearInput = document.getElementById("cardYear").value;
       const MonthInput = document.getElementById("cardMonth").value;
       const cvcInput = document.getElementById("cardDigit").value;
       //ver momak input valueebi da davikide;
       nameInput.test(regName);
       if(nameInput.test(regName) === false){
           alert("Please enter valid name");
       }
       //......
   }

    //egari rac movaswari saxlshi gavagrdzelot



    const FormItem = function(){
        return         <form style={{backgroundColor:'yellow',width: '400px',display:'flex',flexDirection:'column',gap:'10px', height: '400px'}}>
            <div style={{display:'flex',flexDirection:'column'}}>
                <label htmlFor='cardname'>CARDHOLDER NAME</label>
                <input type="text" name="cardname" id="cardname" onChange={(e) => setName(e.target.value.toUpperCase())}></input>
            </div>
            <div style={{display:'flex',flexDirection:'column'}}>
                <label htmlFor='cardNumber'>CARD NUMBER</label>
                <input type="text" name="cardNumber" id="cardNumber" onChange={(e) => setCard(e.target.value)}></input>
            </div>
            <div style={{display:'flex',flexDirection:'column',gap:'10px'}}>
                <label style={{width:'50%'}} htmlFor='cardExp'>EXP. DATE (MM/YY)</label>
                <div style={{width:'50%',display:'flex',flexDirection:'row'}}>
                    <input type="text" name="cardExp" id="cardMonth" onChange={(e) => setMonth(e.target.value)}></input>
                    <input type="text" name="cardExp" id="cardYear" onChange={(e) => setYear(e.target.value)}></input>
                </div>
                <div style={{display:'flex',flexDirection:'column'}}>
                    <label htmlFor='cardDigit'>CVC</label>
                    <input type="text" name="cardDigit" id="cardDigit" onChange={(e) => setCvc(e.target.value)}></input>
                </div>
            </div>
            <button onClick={onSubmit} style={{width:'100%',padding:'10px 10px'}}>Confirm</button>
        </form>
    }

    const CardItem = function() {
        return <div style={{position:'absolute',zIndex:'999',display:'flex',flexDirection:'column',justifyContent:'center',gap:'25px'}}>
            <div style={{backgroundColor:'blue',width:'447px',height:'245px',padding:'15px 15px',display:'flex',flexDirection:'column',justifyContent:'space-between'}}>
                <div style={{display:'flex',flexDirection:'row',gap:'12px'}}>
                    <img src={Oval} alt="Oval"/>
                    <img src={Oval2} alt="Oval2"/>
                </div>
                <div style={{marginTop:'80px'}}>
                    <p style={{fontFamily: 'Space Grotesk',
                        fontWeight: '500',
                        fontStyle: 'Medium',
                        fontSize: '28px',
                        lineHeight: '100%',
                        letterSpacing: '3.42px'
                    }}>{card}</p>
                </div>
                <div style={{display:'flex',flexDirection:'row',justifyContent:'space-between'}}>
                    <short>{name}</short>
                    <short>{month}/{year}</short>
                </div>
            </div>
            <div style={{display:'flex',flexDirection:'column',alignItems:'center',gap:'25px',backgroundColor:'red',width:'447px',height:'245px',padding:'30px 0px'}}>
                <div style={{width:'100%',backgroundColor:'rgba(47, 47, 47, 1)',height:'55px'}}></div>
                <div style={{display:'flex',justifyContent:'flex-end',alignItems:'center',width:'60%',padding:'0px 20px',backgroundColor:'yellow',height:'55px'}}>
                    <short>{cvc}</short>
                </div>

            </div>
        </div>
    }

    return(
        <>
            <CardItem/>
            <FormItem/>
        </>
    )
}


