type Props = {
  color?: string;
};
function Spinner({ color = "white" }: Props) {
  return (
    <div className="flex items-center justify-center">
      <div
        className={`w-7 h-7 border-4 border-${color} border-t-transparent rounded-full animate-spin`}
      ></div>
    </div>
  );
}

export default Spinner;
