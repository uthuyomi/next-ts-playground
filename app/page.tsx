import { Avater } from '@/component/Avater';

export default function Page() {
    return (
        <Profile />
    )
}

function Profile() { 
    return (
        <Avater
            person={{ name: "Lin Lanying", imageId: "1bX5QH6" }}
            size={100}
        />
    )
}

//親からコンポーネントを読み込み表示確認