import PropTypes from "prop-types";
import Feature from "../Feature/Feature";

const PriceOption = ({option}) => {
    const {name,price,currency,billing_cycle,features}=option;
    return (
        <div className="bg-blue-500 text-white p-4 ">
            <h1 className="text-3xl text-center my-8">{name}</h1>
            <h2 className="text-center">
                <span className="text-5xl font-bold">{price}</span>
                <span className="text-5xl font-bold"> {currency}</span>
                <span className="text-3xl"> {billing_cycle}</span>
            </h2>
          <div className="mt-2">
            {
                features.map((feature,index)=> <Feature key={index} feature={feature}></Feature> )
            }
          </div>
          <button className="mt-12 flex-grow bg-green-600 w-full py-2 rounded-lg font-bold hover:bg-green-900 ">Buy Now</button>

           
        </div>
    );
};
PriceOption.PropTypes={
    option:PropTypes.object
}
export default PriceOption;