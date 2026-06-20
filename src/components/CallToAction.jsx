import Link from "next/link";
import Button from "./Button";

const CallToAction = ({
  title,
  description,
  buttonText,
  buttonUrl,
  bgImageUrl,
}) => {
  return (
    <div
      className="px-6 sm:px-20 md:px-32 lg:px-48 py-6 h-auto sm:h-60 flex items-center justify-around flex-col sm:flex-row text-white text-center shadow-lg bg-cover bg-center"
      style={{
       // backgroundImage: `url(${bgImageUrl})`,
      }}
    >
      <div className="flex-1 ">
        <h2 className="text-black text-2xl sm:text-4xl font-bold mb-4 text-center sm:text-left">
          {title}
        </h2>
        <p className="text-black mb-6 text-center sm:text-left">{description}</p>
      </div>
      <div className="flex-1 flex justify-end">
        <Link href={"/contact"} className="">
          <Button title={"Contact"} />
        </Link>
      </div>
    </div>
  );
};

export default CallToAction;
