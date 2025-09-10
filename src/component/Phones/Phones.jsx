import axios from 'axios';
import React, { useState } from 'react';
import Phones from './Phones';

const Phones = () => {
    const [phones,setPhones]=useState([]);
    useState(()=>{
        axios.get('https://openapi.programming-hero.com/api/phones?search=iphone')
        .then((res)=>{
            setPhones(res.data)
            console.log(phones)
        },[])
    })

    return (
        <div>
            <h1 className=''>Phones : {phones.length}</h1>
        </div>
    );
};

export default Phones;