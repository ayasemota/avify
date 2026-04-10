interface ButtonProps {
  text: string;
  variant?: "primary" | "secondary";
}

export default function Button({ text, variant = "primary" }: ButtonProps) {
  const variants = {
    primary: "bg-purple text-white",
    secondary: "bg-transparent border-2 border-purple text-white",
  };

  return (
    <button className={`cursor-pointer text-[12px] px-6 py-3 font-bold transition-all hover:scale-105 ${variants[variant]}`}>
      {text}
    </button>
  );
}