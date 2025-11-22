import React from 'react'
import { locations, type Location } from '../../data/locations'

interface InterfaceProps {
    onSelectLocation: (location: Location) => void
}

const Interface: React.FC<InterfaceProps> = ({ onSelectLocation }) => {
    return (
        <div className="ui-container">
            <div className="ui-header">
                <h1>Earth Check-in</h1>
                <p>Select a destination to travel</p>
            </div>
            <div className="ui-controls">
                <h3>Destinations</h3>
                {locations.map((loc) => (
                    <button
                        key={loc.id}
                        className="location-btn"
                        onClick={() => onSelectLocation(loc)}
                    >
                        {loc.name}
                    </button>
                ))}
            </div>
        </div>
    )
}

export default Interface
