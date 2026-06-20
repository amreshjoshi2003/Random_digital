
const Button = ({ title }) => {
  return (
    <button
      className={`bg-green-500 hover:bg-green-600 font-semibold px-5 py-2 rounded-lg text-white cursor-pointer`}
    >
      {title}
    </button>
  );
};

export default Button;
