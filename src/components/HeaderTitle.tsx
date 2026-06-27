interface HeaderTitleProps {
  data: string;
}

export default function HeaderTitle({ data }: HeaderTitleProps) {
  return (
    <h2 className="text-gray-900 lg:text-4xl text-lg font-bold font-manrope leading-normal lg:text-start">
      {data}
      <svg width="180" className="mt-1" height="6" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path fill="#0A4B94" d="M0 0h48v4H0z" />
        <path fill="#1E6FBA" d="M52 0h16v4H52z" />
        <path fill="#3B9AE1" d="M72 0h8v4h-8z" />
        <path fill="#7CC1F5" d="M84 0h4v4h-4z" />
        <path fill="#A8D8F9" d="M90 0h4v4h-4z" />
        <path fill="#D4EBFC" d="M96 0h4v4h-4z" />
        <path fill="#E8F4FE" d="M102 0h4v4h-4z" />
        <path fill="#F5FAFF" d="M108 0h4v4h-4z" />
      </svg>
    </h2>
  );
}
