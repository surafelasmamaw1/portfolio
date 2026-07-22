interface TagProps {
  children: string;
  className?: string;
}

export default function Tag({ children, className = "" }: TagProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full bg-border px-3.5 py-1.5 text-body-small font-medium text-foreground ${className}`}
    >
      {children}
    </span>
  );
}
