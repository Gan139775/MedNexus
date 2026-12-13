export default function DoctorIllustration() {
  return (
    <svg
      viewBox="0 0 320 280"
      role="img"
      aria-label="Animated illustration of a doctor"
      className="doctor-float mx-auto w-full drop-shadow-sm"
    >
      <circle cx="160" cy="135" r="118" fill="#DCEEFF" />
      <circle cx="58" cy="97" r="5" fill="#0F9F92" className="health-sparkle" />
      <circle cx="265" cy="71" r="4" fill="#2764D8" className="health-sparkle health-sparkle-delay" />
      <path d="M44 174h18m-9-9v18" stroke="#0F9F92" strokeWidth="4" strokeLinecap="round" />
      <path d="M255 207h15m-7.5-7.5v15" stroke="#2764D8" strokeWidth="3.5" strokeLinecap="round" />
      <ellipse cx="160" cy="258" rx="82" ry="11" fill="#142B4A" opacity=".1" />

      <g>
        <path d="M143 119h34v34h-34z" fill="#D99A75" />
        <path
          d="M115 142l28-15 17 20 17-20 29 15 19 111H95z"
          fill="#fff"
          stroke="#C9D8E8"
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path d="M143 127l17 20-16 20-15-28z" fill="#E8F1FA" />
        <path d="M177 127l-17 20 16 20 15-28z" fill="#E8F1FA" />
        <path d="M152 147h16l-8 13z" fill="#0F9F92" />
        <path d="M126 168v78m68-78v78" stroke="#D6E1ED" strokeWidth="2" />
        <rect x="177" y="177" width="21" height="27" rx="4" fill="#E8F4FF" stroke="#B8D5F2" />
        <path d="M183 184h9m-9 5h9" stroke="#2764D8" strokeWidth="2" strokeLinecap="round" />
        <path d="M144 161c-1 24 4 38 16 38s17-14 16-38" fill="none" stroke="#142B4A" strokeWidth="4" />
        <path d="M144 161c-1 24 4 38 16 38" fill="none" stroke="#0F9F92" strokeWidth="3" />
        <circle cx="176" cy="160" r="5" fill="#2764D8" />
        <circle cx="160" cy="200" r="5" fill="#0F9F92" />

        <path d="M121 74c0-25 16-40 39-40 25 0 40 17 40 41v23h-79z" fill="#273B59" />
        <circle cx="160" cy="83" r="34" fill="#E6AD89" />
        <path d="M127 76c2-25 16-39 36-39 18 0 31 11 36 29-11-3-18-11-22-20-10 14-27 21-50 21z" fill="#273B59" />
        <path d="M145 86h1m28 0h1" stroke="#142B4A" strokeWidth="4" strokeLinecap="round" />
        <path d="M151 101c5 5 13 5 18 0" fill="none" stroke="#A95652" strokeWidth="2.5" strokeLinecap="round" />

        <g className="doctor-wave">
          <path
            d="M191 146c15-7 28-2 37 10l14 18-21 17-18-22-16 1z"
            fill="#fff"
            stroke="#C9D8E8"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <path d="M237 171l14-31 13 6-12 37-15 11z" fill="#E6AD89" />
          <path d="M250 145l11-22c2-4 7-5 10-2 2 2 2 5 1 8l-5 12 7-10c2-3 6-4 9-2 3 2 3 6 1 9l-8 12 5-4c3-2 7-1 9 2 2 3 1 7-2 9l-10 8c-5 4-13 4-19 1l-9-5z" fill="#E6AD89" />
        </g>
      </g>
    </svg>
  );
}
