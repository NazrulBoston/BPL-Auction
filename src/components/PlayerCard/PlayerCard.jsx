import { useState } from "react";


const PlayerCard = ({ player, setAvailableBalance, availableBalance }) => {
    const { playerName, country, image, rating, role, soldPrice } = player;
    const [isSelected, setIsSelected] = useState(false);

    const handlePlayerData = () => {
        if(availableBalance < soldPrice){
            alert("Not enough coins to buy")
            return;
        }
        setIsSelected(true)
        setAvailableBalance(availableBalance - soldPrice)
    }

    return (
        <div className="card bg-base-100 shadow-sm">
            <figure>
                <img className="w-full h-80"
                    src={image}
                    alt="Player Image" />
            </figure>
            <div className="px-2">
                <h2 className="card-title">{playerName}</h2>
                <div className="flex justify-between border-b-2"  >
                    <p className="mb-3"> {country}</p>
                    <p className="mb-3">{role}</p>
                </div>
                <p className="mt-3">Rating: {rating}</p>
                <div className="flex justify-between mb-4">
                    <p>Price: ${soldPrice}</p>
                    <button disabled={isSelected} onClick={handlePlayerData}
                        className="btn">{isSelected === true ? "Selected" : "Choose Player"}</button>

                </div>

            </div>
        </div>
    );
};

export default PlayerCard;