const VARIANTS = ['primary', 'secondary', 'ghost'] as const;

type varent = (typeof VARIANTS)[number];

type badgprops = {
  lable: string;
  variant?: varent;
};

export function Badge({ lable, variant = 'primary' }: badgprops) {
  const style: Record<varent, React.CSSProperties> = {
    primary: {
      color: 'red',
    },
    secondary: {
      color: 'yellow',
    },
    ghost: {
      color: 'black',
    },
  };

  return <span style={style[variant]}>{lable}</span>;
}
