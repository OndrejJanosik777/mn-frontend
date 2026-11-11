import React from 'react';
import { useState, useEffect, useRef } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import C01_NAV_BAR from '../../components/c01-nav-bar/c01.js';
import { setActiveService, setActiveMoment, setActiveKW } from '../../app/features/apiSlice.js'

import './p03.scss';
import moment from 'moment';

const P03_TERMIN_RESERVATION = () => {
  // possible services
  let services = [
    {
        id: 1,
        name: "Erstkonsultation (45min)",
        length: 3,
    },
    {
        id: 2,
        name: "Klassische Massage (60min)",
        length: 4,
    },
    {
        id: 3,
        name: "Klassische Massage (90min)",
        length: 6,
    },
    {
        id: 4,
        name: "Klassische Fussreflexzonen-Massage (60min)",
        length: 4,
    },
    {
        id: 5,
        name: "Reflektorische Lymphdrainage (60min)",
        length: 4,
    },
    {
        id: 6,
        name: "Psychozonen-Massage am Fuss (60min)",
        length: 4,
    },
    {
        id: 7,
        name: "Pränatale Metamorphose (60min)",
        length: 4,
    },
    {
        id: 8,
        name: "Energiebehandlung (90min)",
        length: 6,
    }
];

  const activeService = useSelector((state) => state.api.activeService);
  const activeMoment = useSelector((state) => state.api.activeMoment);
  const activeKW = useSelector((state) => state.api.activeKW);
  const dispatch = useDispatch();

  // selected service
  const [activeID, set_activeID] = useState(0);
//   const [activeMoment, set_activeMoment] = useState(moment());
    
    useEffect(() => {
        console.log('moment changed...')
    }, [activeMoment]);


    function showState() {
        console.log("activeMoment: ", activeMoment.format("YYYY-MM-DDTHH:mm"))
    }   

  return (
    <div className='p03'>
        <C01_NAV_BAR />
        <div className='p03-header' onClick={() => showState()}>1. select service</div>
        <ul >
          {services.map((item) => {
            return <li 
                className={item.id === activeService ? 'p03-li-selected' : ''}
                onClick={()=>dispatch(setActiveService(item.id))}
              key={Math.random() * 1000000}
            >
              {item.name}
              </li>
          })}
        </ul>
        <div className='p03-header'>2. select date and time</div>
          <div className='p03-date-and-time'>
            <div 
                style={{width: "20px", backgroundColor: "cyan", alignItems: "center"}}
                onClick={()=> {
                    dispatch(setActiveMoment(activeMoment.subtract(1,'week')));
                    dispatch(setActiveKW(activeMoment.format("WW")))
                }}
                // onClick={()=> dispatch(setactiveKW(activeKW-1))}
            >
                {"<"}
            </div>
            <table className='p03-date-and-time-table'>
                <thead style={{ width: "100%" }}> 
                    <tr style={{width: "100%",  border: "1px solid black", display: "flex", justifyContent: "space-between", columnSpan: 5}}>
                        {/* <th>KW 45 (2.Nov 2026 - 6.Nov 2026)</th> */}
                        <th>{`KW${activeMoment.format("WW")} (${activeMoment.format("YYYY")})`}</th>
                        {/* <th>{activeMoment.format("YYYY-MM-DDTHH:mm")}</th> */}
                        {/* <th>{activeKW}</th> */}
                    </tr>
                    <tr style={{width: "100%",  border: "1px solid black", display: "flex", justifyContent: "space-between"}}>
                        <th>Mo</th>
                        <th>Die</th>
                        <th>Mit</th>
                        <th>Do</th>
                        <th>Fr</th>
                    </tr>
                </thead>
                <tbody>
                    <tr style={{width: "100%",  border: "1px solid black", display: "flex", justifyContent: "space-between"}}>
                        <td></td>
                        <td>7:30</td>
                        <td></td>
                        <td>7:30</td>
                        <td>7:30</td>
                    </tr>
                        <tr style={{width: "100%",  border: "1px solid black", display: "flex", justifyContent: "space-between"}}>
                        <td></td>
                         <td>8:00</td>
                        <td></td>
                        <td>8:00</td>
                        <td>8:00</td>
                    </tr>
                        <tr style={{width: "100%",  border: "1px solid black", display: "flex", justifyContent: "space-between"}}>
                        <td>8:30</td>
                        <td>8:30</td>
                        <td></td>
                        <td>8:30</td>
                        <td>8:30</td>
                    </tr>
                        <tr style={{width: "100%",  border: "1px solid black", display: "flex", justifyContent: "space-between"}}>
                        <td>9:30</td>
                        <td>9:30</td>
                        <td></td>
                        <td>9:30</td>
                        <td>9:30</td>
                    </tr>
                        <tr style={{width: "100%",  border: "1px solid black", display: "flex", justifyContent: "space-between"}}>
                        <td>10:30</td>
                        <td>10:30</td>
                        <td>10:30</td>
                        <td>10:30</td>
                        <td>10:30</td>
                    </tr>
                </tbody>
            </table>
            <div 
                style={{width: "20px", backgroundColor: "cyan"}}
                // onClick={()=> dispatch(() => {
                //     let newMoment = setActiveMoment(activeMoment.add(1,'week'))

                //     return [...newMoment];
                // })}
                onClick={()=> {
                    dispatch(setActiveMoment(activeMoment.add(1,'week')));
                    dispatch(setActiveKW(activeMoment.format("WW")))
                }}
                // onClick={()=> dispatch(setactiveKW(activeKW+1))}
            >
                {">"}
            </div>
          </div>
        <div className='p03-header'>3. finish booking</div>
        <div>First Name: </div>
        <div>Last Name: </div>
        <div>Confirm</div>
    </div>
    );  
}

export default P03_TERMIN_RESERVATION;