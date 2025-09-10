import PropTypes from 'prop-types';
import React from 'react';

const Feature = ({feature}) => {
    return (
        <div className='text-center '>
            <p className='flex items-center'>
               <li className='ms-5' key={personalbar.id}>
                 {feature}
               </li>
            </p>
        </div>
    );
};
Feature.PropTpes ={
    feature:PropTypes.string
}

export default Feature;