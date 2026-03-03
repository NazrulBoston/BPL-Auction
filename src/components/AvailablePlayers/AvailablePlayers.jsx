import { use } from "react";
import PlayerCard from "../PlayerCard/PlayerCard";


const AvailablePlayers = ({promisePlayer, setAvailableBalance, availableBalance}) => {
    const players = use(promisePlayer)
    console.log(players);

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 my-6">
            {
                players.map(player => <PlayerCard availableBalance={availableBalance} setAvailableBalance={setAvailableBalance} player={player}></PlayerCard>)
            }
        </div>
    );
};

export default AvailablePlayers;