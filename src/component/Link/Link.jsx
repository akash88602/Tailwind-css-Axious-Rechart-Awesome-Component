import PropTypes from 'prop-types'; 

const Link = ({route}) => {
    

    return (
        <div className='mr-10 PX-6 hover:bg-yellow-500'>
            <li><a href={route.path}>{route.name}</a></li>
        </div>
    );
};
Link.PropTypes={
    route:PropTypes.object
}
export default Link;