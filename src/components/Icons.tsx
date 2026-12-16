type IconProps = {
  size?: number;
  className?: string;
  color?: string;
};

export function IconArrowRight({
  size = 20,
  className,
  color = "currentColor",
}: IconProps) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden
      focusable="false"
    >
      <path
        d="M18.0893 10.5892C18.4147 10.2638 18.4147 9.73612 18.0893 9.41069L14.7559 6.07735C14.4305 5.75192 13.9029 5.75192 13.5774 6.07735C13.252 6.40279 13.252 6.93043 13.5774 7.25586L15.4882 9.16661H2.5C2.03978 9.16661 1.66668 9.5397 1.66668 9.99994C1.66668 10.4602 2.03978 10.8333 2.5 10.8333H15.4882L13.5774 12.744C13.252 13.0695 13.252 13.5971 13.5774 13.9225C13.9029 14.248 14.4305 14.248 14.7559 13.9225L18.0893 10.5892Z"
        fill={color}
      />
    </svg>
  );
}

export function IconSearch({ size = 24, className }: IconProps) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" preserveAspectRatio="xMidYMid meet" aria-hidden focusable="false">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M11 2C6.02966 2 2 6.02945 2 11C2 15.9706 6.02966 20 11 20C13.125 20 15.078 19.2635 16.6177 18.0319L20.2929 21.7071C20.6834 22.0976 21.3166 22.0976 21.7071 21.7071C22.0976 21.3166 22.0976 20.6834 21.7071 20.2929L18.0319 16.6177C19.2635 15.078 20 13.125 20 11C20 6.02945 15.9703 2 11 2ZM4 11C4 7.13402 7.13401 4 11 4C14.866 4 18 7.13402 18 11C18 14.866 14.866 18 11 18C7.13401 18 4 14.866 4 11Z"
        fill="#211E1D"
      />
    </svg>
  );
}

export function IconHeart({ size = 24, className }: IconProps) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" preserveAspectRatio="xMidYMid meet" aria-hidden focusable="false">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M10.4585 2.7314C11.0988 3.05568 11.6201 3.43522 12.0003 3.75432C12.3805 3.43522 12.9018 3.05568 13.542 2.73141C14.993 1.99656 17.0812 1.54207 19.4296 2.7314C20.9297 3.49112 21.9445 4.64068 22.4971 6.03638C23.0422 7.41332 23.1163 8.97215 22.8539 10.5537C22.4068 13.2483 20.5651 15.6528 18.6735 17.5054C16.7584 19.3811 14.6585 20.8196 13.4742 21.5697C12.5677 22.1438 11.4329 22.1438 10.5264 21.5697C9.34213 20.8196 7.2422 19.3811 5.32702 17.5054C3.43546 15.6528 1.5937 13.2483 1.1466 10.5537C0.884182 8.97215 0.958253 7.41332 1.50341 6.03638C2.05601 4.64068 3.07077 3.49112 4.57088 2.7314C6.91928 1.54207 9.00756 1.99656 10.4585 2.7314ZM12 6.138C11.707 6.13801 11.4284 6.00918 11.2384 5.78572L11.2228 5.76819C11.2073 5.75092 11.1811 5.72247 11.1449 5.68498C11.0723 5.60982 10.9601 5.49931 10.8124 5.37006C10.5146 5.10962 10.0849 4.78407 9.55491 4.51563C8.51387 3.9884 7.11333 3.68565 5.47449 4.51563C4.4045 5.05752 3.73325 5.83739 3.36297 6.77262C2.98526 7.72663 2.89959 8.90024 3.11962 10.2263C3.46106 12.2841 4.92846 14.3156 6.72645 16.0765C8.50082 17.8144 10.4708 19.1671 11.5965 19.8801C11.8496 20.0403 12.151 20.0403 12.4041 19.8801C13.5298 19.1671 15.4997 17.8144 17.2741 16.0765C19.072 14.3156 20.5394 12.2841 20.8809 10.2263C21.1009 8.90024 21.0152 7.72663 20.6375 6.77262C20.2672 5.83739 19.596 5.05752 18.526 4.51563C16.8871 3.68565 15.4867 3.9884 14.4457 4.51563C13.9156 4.78406 13.486 5.10961 13.1883 5.37005C13.0405 5.49929 12.9284 5.6098 12.8557 5.68496C12.8195 5.72246 12.7934 5.7509 12.7778 5.76817L12.7626 5.7852C12.5713 6.00962 12.2932 6.138 12 6.138Z"
        fill="#211E1D"
      />
    </svg>
  );
}

export function IconBag({ size = 18, className }: IconProps) {
  return (
    <svg className={className} width={19} height={size} viewBox="0 0 19 24" fill="none" preserveAspectRatio="xMidYMid meet" aria-hidden focusable="false">
      <path
        d="M1.5 8.5H17.5L16.2 20.2C16.1 21.2 15.3 22 14.3 22H4.7C3.7 22 2.9 21.2 2.8 20.2L1.5 8.5Z"
        stroke="#211E1D"
        strokeWidth="1.5"
        fill="none"
      />
      <path
        d="M6 8.5V6.5C6 4.567 7.567 3 9.5 3C11.433 3 13 4.567 13 6.5V8.5"
        stroke="#211E1D"
        strokeWidth="1.5"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function IconUser({ size = 24, className }: IconProps) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" preserveAspectRatio="xMidYMid meet" aria-hidden focusable="false">
      <circle cx="12" cy="8" r="3.25" stroke="#211E1D" strokeWidth="1.5" />
      <path
        d="M5.5 19.5C5.5 16.4624 8.18629 14 12 14C15.8137 14 18.5 16.4624 18.5 19.5"
        stroke="#211E1D"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function IconPlus({ size = 18, className }: IconProps) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 18 18" fill="none" preserveAspectRatio="xMidYMid meet" aria-hidden focusable="false">
      <path d="M9 3.5V14.5M3.5 9H14.5" stroke="#000" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function IconMenu({ size = 24, className }: IconProps) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" preserveAspectRatio="xMidYMid meet" aria-hidden focusable="false">
      <path d="M4 7H20M4 12H20M4 17H20" stroke="#211E1D" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function IconClose({ size = 24, className }: IconProps) {
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" preserveAspectRatio="xMidYMid meet" aria-hidden focusable="false">
      <path d="M6 6L18 18M18 6L6 18" stroke="#211E1D" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}
