import { useState } from "react";

export default function Linguaggi(props) {
    const { titolo, contenuto, color } = props;
    const [isOpen, setIsOpen] = useState(false);

    


    return (
        <div>
            <div className="languages-card">
                <button className={`button ${isOpen ? 'active' : ''}`}
        style={{ backgroundColor: color }}
                
                    onClick={() => { setIsOpen((current) => !current) }}>{titolo}
                </button>
                {isOpen && <p>{contenuto}</p>}
            </div>
        </div>
    )
}