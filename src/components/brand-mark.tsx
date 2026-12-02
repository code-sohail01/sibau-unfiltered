export function BrandMark({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="64" height="64" fill="#092B4B" />
      <path
        d="M13 16.5C21 14.5 27 16 32 20C37 16 43 14.5 51 16.5V46C43 44 37 45.5 32 49C27 45.5 21 44 13 46V16.5Z"
        stroke="#F6F3EA"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M32 20V49M18 23C22 22.4 25 23.2 28 25M18 29C22 28.4 25 29.2 28 31M36 25C39 23.2 42 22.4 46 23M36 31C39 29.2 42 28.4 46 29"
        stroke="#F6F3EA"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M42 37H52"
        stroke="#E98755"
        strokeWidth="3"
        strokeLinecap="square"
      />
      <path
        d="M47 32V42"
        stroke="#E98755"
        strokeWidth="3"
        strokeLinecap="square"
      />
    </svg>
  );
}
