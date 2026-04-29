import RingLoader from "react-spinners/RingLoader";

const Loader = ({
  show = false,
  text = "",
  backdrop = true,
}) => {
  if (!show) return null;

  return (
    <div
      className={`fixed inset-0 z-20 flex flex-col items-center justify-center
      ${backdrop ? "bg-green-100/40 backdrop-blur-sm" : ""}`}
    >
      <RingLoader color="#166534" size={80} />
      {text && (
        <p className="mt-4 text-green-800 text-sm font-medium">
          {text}
        </p>
      )}
    </div>
  );
};

export default Loader;
