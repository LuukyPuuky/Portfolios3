interface stackProps {
  stack: string[];
}

const Stack = ({ stack }: stackProps) => {
  return (
    <div className="space-y-4">
      <h3 className="text-xs font-semibold tracking-widest uppercase mb-4 text-white/50">
        Stack
      </h3>
      <ul className="space-y-1 font-bold text-sm md:text-base">
        {stack.map((stack) => (
          <li key={stack}>{stack}</li>
        ))}
      </ul>
    </div>
  );
};

export default Stack;
