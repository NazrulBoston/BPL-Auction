import logoImg from '../assets/logo.png';
import coinImg from '../assets/Coin.png'

const Navbar = ({availableBalance}) => {
    return (
        <div className="navbar ">
            <div className="flex-1">
                <img src={logoImg} alt="logoImage" />
            </div>
            <div className="flex-none">
                <div className='flex gap-1'>
                    <span>{availableBalance}</span>
                    <span>Coin</span>
                    <span><img src={coinImg} alt="" /></span>
                </div>
            </div>
        </div>
    );
};

export default Navbar;