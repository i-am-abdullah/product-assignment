interface TitleProps {
  level?: "h1" | "h2" | "h3" | "h4";
  children: React.ReactNode;
}

export default function Title({
  level = "h3",
  children,
}: TitleProps) {
  const Tag = level;

  const sizes: Record<typeof level, string> = {
    h1: "text-3xl",
    h2: "text-2xl",
    h3: "text-xl",
    h4: "text-lg",
  };

  return (
    <Tag className={`font-semibold ${sizes[level]}`}>
      {children}
    </Tag>
  );
}
