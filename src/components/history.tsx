import Header from "./Header";
import { useLocation } from "react-router-dom";
import { fetchDataMultiSearch } from "../api";
import { useState } from "react";
import type { IData } from "../api";
import { AnimatePresence, motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";

const boxVariants = {
  initial: { scale: 1 },
  hover: (custom: number) => ({
    scale: 1.5,
    y: -20,
    x: custom % 4 === 0 ? 100 : custom % 4 === 3 ? -100 : 0,
    zIndex: 50,
    transition: { delay: 0.5, duration: 0.5 },
  }),
};
const spanVariants = {
  initial: { opacity: 0 },
  hover: { opacity: 1, transition: { delay: 0.5 } },
};

const History = () => {
  const location = useLocation();
  const keyword = new URLSearchParams(location.search).get("keyword");
  const { data, isLoading } = useQuery<IData>({
    queryKey: ["searched", keyword],
    queryFn: () => fetchDataMultiSearch(keyword ? keyword : ""),
  });
  const [slideIdx, setSlideIdx] = useState(0);
  const filteredResults = data?.results.filter((item) => item.backdrop_path !== null && item.media_type !== "person");
  const handleSlide = () => {
    if (slideIdx + 4 >= (filteredResults?.length || 0)) {
      setSlideIdx(0);
    } else {
      setSlideIdx((prev) => prev + 4);
    }
  };

  return (
    <div className="container bg-black w-[100vw] h-[100vh] flex flex-col relative">
      <Header />
      <h1 className="text-white mt-5">Keyword: "{keyword}"</h1>
      {isLoading ? (
        <div>"Loading..."</div>
      ) : (
        <AnimatePresence>
          <motion.div
            className="slider flex mt-20 gap-2 absolute w-full top-30"
            key={slideIdx}
            initial={{ x: 1540, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: -1540, opacity: 0 }}
            transition={{ duration: 1 }}
          >
            {filteredResults?.slice(slideIdx, slideIdx + 4).map((item, idx) => {
              return (
                <motion.div
                  className="text-white bg-red-500 w-1/4 h-[270px] bg-cover bg-center flex justify-center items-center relative"
                  key={item.id}
                  variants={boxVariants}
                  initial="initial"
                  whileHover="hover"
                  custom={idx}
                  style={{
                    backgroundImage: `url(https://image.tmdb.org/t/p/original/${item.backdrop_path})`,
                  }}
                >
                  <motion.span
                    className="text-white w-full h-60 bg-gray-800/70 absolute bottom-0 z-50 flex justify-center items-center"
                    variants={spanVariants}
                  >
                    Title:{item.title || item.name}
                    <br />
                    Type:{item.media_type}
                    <br />
                    <br />
                    {item.overview.length > 100 ? `${item.overview.slice(0, 100)}...` : item.overview}
                  </motion.span>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      )}
      <div className="flex justify-between mt-10 absolute w-full top-130 justify-center items-center">
        <button className="text-white bg-red-500 p-2 cursor-pointer" onClick={handleSlide}>
          Next
        </button>
      </div>
    </div>
  );
};
export default History;
