import GreetingBlock from "./greetingBlock";

interface Props {
    date: string;
    time: string;
    greeting: string;
    fullName: string;
    onOpenModal: () => void;
}

export default function HeaderSection({
    date,
    time,
    greeting,
    fullName,
}: Props) {
    return (
        <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-6">
            <GreetingBlock
                date={date}
                time={time}
                greeting={greeting}
                fullName={fullName}
            />

            <div className="w-64 h-64 overflow-hidden ">
                <img
                    src="/hero.png"
                    alt="Hero Illustration"
                    className="w-full h-full object-cover"
                />
            </div>
        </div>
    );
}
