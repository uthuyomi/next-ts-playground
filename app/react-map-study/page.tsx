import { people } from './data.js';
import { getImageUrl } from './utils.js';
import Image from 'next/image';

export default function Page(){
    return(
        <List/>
    )
}

function List(){
    const listItems = people.map(person =>
        <li key={person.id}>
            <Image
            src={getImageUrl(person)}
            alt={person.name}
            width={70}
            height={70}
            />
            <p>
                <b>person.name</b>
                {' '+person.profession+' '}
                knoen for {person.accomplishment}
            </p>
        </li>
    )
    return(
        <article>
            <h1>Scientists</h1>
            <ul>{listItems}</ul>
        </article>
    )
}