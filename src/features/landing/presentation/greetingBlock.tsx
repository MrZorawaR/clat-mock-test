interface Props {
  date: string;
  time: string;
  greeting: string;
  fullName: string;
}

export default function GreetingBlock({ date, time, greeting, fullName }: Props) {
  return (
    <div>
      <p className="text-sm text-[#4F5E78]">{date}</p>

      <h1 className="text-3xl font-semibold text-[#1B2B48] mt-1">
        {greeting}, <span className="text-[#1E68D0]">{fullName}</span>
      </h1>

      <p className="text-[#4F5E78] text-sm mt-1">{time} IST</p>

      <p className="mt-4 text-[15px] text-[#1B2B48] italic border-l-4 border-[#1E68D0] pl-4">
        “Every practice brings you closer to your best.”
      </p>
    </div>
  );
}
