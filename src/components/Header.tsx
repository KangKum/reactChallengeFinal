import styled from "styled-components";
import { motion, useAnimation } from "framer-motion";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

const paths = [
  // N
  "M140.803 258.904c-15.404 2.705-31.079 3.516-47.294 5.676l-49.458-144.856v151.073c-15.404 1.621-29.457 3.783-44.051 5.945v-276.742h41.08l56.212 157.021v-157.021h43.511v258.904z",
  // E
  "M225.934 101.346c16.757 0 42.431-.811 57.835-.811v43.24c-19.189 0-41.619 0-57.835.811v64.322c25.405-1.621 50.809-3.785 76.482-4.596v41.617l-119.724 9.461v-255.39h119.724v43.241h-76.482v58.105z",
  // T
  "M463.218 43.242h-44.862v198.908c-14.594 0-29.188 0-43.239.539v-199.447h-44.862v-43.242h132.965l-.002 43.242z",
  // F
  "M533.484 98.374h59.187v43.24h-59.187v98.104h-42.433v-239.718h120.808v43.241h-78.375v55.133z",
  // L
  "M682.125 201.881c24.594.539 49.456 2.434 73.51 3.783v42.701c-38.646-2.434-77.293-4.863-116.75-5.676v-242.689h43.24v201.881z",
  // I
  "M792.119 251.338c13.783.812 28.377 1.623 42.43 3.242v-254.58h-42.43v251.338z",
  // X
  "M1024 0l-54.863 131.615 54.863 145.127c-16.217-2.162-32.432-5.135-48.648-7.838l-31.078-79.994-31.617 73.51c-15.678-2.705-30.812-3.516-46.484-5.678l55.672-126.75-50.269-129.992h46.482l28.377 72.699 30.27-72.699h47.295z",
];

const HeadLine = styled.div`
  display: flex;
  align-items: center;
  background-color: black;
  color: white;
  height: 60px;
  width: 100%;
`;
const Logo = styled.span`
  font-size: 24px;
  padding: 0 20px;
  width: 100px;
  height: 25px;
  margin-right: 50px;
`;

const Header = () => {
  const navigate = useNavigate();
  const inputAnimation = useAnimation();
  const inputOpen = () => {
    inputAnimation.start({ width: 200, opacity: 1 });
  };
  const inputClose = () => {
    inputAnimation.start({ width: 0, opacity: 0 });
  };
  const { register, handleSubmit } = useForm();
  const onSubmit = (data: any) => {
    navigate(`/history?keyword=${data.search}`);
  };

  return (
    <HeadLine onClick={inputClose}>
      <Logo>
        <svg xmlns="http://www.w3.org/2000/svg" width="100" height="25" viewBox="0 0 1024 276.742">
          {paths.map((d, i) => (
            <motion.path
              key={i}
              d={d}
              fill="#e50914"
              stroke="white"
              strokeWidth="6"
              initial={{ y: -100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.2, delay: i * 0.1 }}
            />
          ))}
        </svg>
      </Logo>
      <ul className="flex gap-4">
        <li className="cursor-pointer w-18 flex justify-center">
          <Link to="/">Movies</Link>
        </li>
        <li className="cursor-pointer w-18 flex justify-center">
          <Link to="/tv">TV Shows</Link>
        </li>
        <li className="cursor-pointer w-18 flex justify-center">
          <Link to="/history">History</Link>
        </li>
      </ul>
      <form className="ml-212 flex" onSubmit={handleSubmit(onSubmit)} onClick={(e) => e.stopPropagation()}>
        <motion.input
          {...register("search", { required: true, minLength: 2 })}
          placeholder="search..."
          className="border pl-1"
          animate={inputAnimation}
          initial={{ width: 0, opacity: 0 }}
        />
        <motion.svg
          onClick={() => {
            inputOpen();
          }}
          xmlns="http://www.w3.org/2000/svg"
          width="24"
          height="24"
          viewBox="0 0 640 640"
          className="cursor-pointer"
        >
          <path
            d="M480 272C480 317.9 465.1 360.3 440 394.7L566.6 521.4C579.1 533.9 579.1 554.2 566.6 566.7C554.1 579.2 533.8 579.2 521.3 566.7L394.7 440C360.3 465.1 317.9 480 272 480C157.1 480 64 386.9 64 272C64 157.1 157.1 64 272 64C386.9 64 480 157.1 480 272zM272 416C351.5 416 416 351.5 416 272C416 192.5 351.5 128 272 128C192.5 128 128 192.5 128 272C128 351.5 192.5 416 272 416z"
            fill="white"
          />
        </motion.svg>
      </form>
    </HeadLine>
  );
};

export default Header;
