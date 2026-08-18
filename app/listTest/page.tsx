
import { people } from "./data.js";
import { getImageUrl } from "./utils.js";
import Image from "next/image";

export default function List() { 
    const chemists = people.filter(person =>
        person.profession === 'chemist'
    );
    const listItems = chemists.map(person =>
        <li key={person.id}>
            <Image
                src={getImageUrl(person)}
                alt={person.name}
                width={50}
                height={50}
            />
            <p>
                <b>{person.name}</b>
                { }
            </p>
        </li>
    )
}