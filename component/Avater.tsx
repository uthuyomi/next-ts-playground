import Image from 'next/image';

type Person = {
  name: string;
  imageId: string;
}

export function Avater({ person, size }: { person: Person; size: number}) { 
    return (
      <Image
            className="avatar"
            src={
              'https://react.dev/images/docs/scientists/' +
              person.imageId +
              '.jpg'
            }
            alt={person.name}
            width={size}
            height={size}
      />
    );
}


//Avater.tsxというコンポーネント名